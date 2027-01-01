#!/bin/bash
# Claude Codeのクラウドセッションで、.nvmrcのNode.jsと依存関係を用意する。
# 手元のセッションでは何もしない。標準出力はClaudeへの文脈として渡される。

[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0

# 準備に失敗してもセッションは続け、原因をClaudeに伝える。
fail() {
  echo "クラウド環境の準備に失敗: $1。npmの検査を実行する前に原因を確認してください（.claude/hooks/cloud-setup.sh）。"
  exit 0
}

cd "${CLAUDE_PROJECT_DIR:-.}" || fail "リポジトリのルートへ移動できない"

version="$(tr -d '[:space:]' < .nvmrc)"
version="${version#v}"
[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || fail ".nvmrcの版を読み取れない"

case "$(uname -m)" in
  x86_64) arch=x64 ;;
  aarch64 | arm64) arch=arm64 ;;
  *) fail "未対応のCPU $(uname -m)" ;;
esac

name="node-v$version-linux-$arch"
store="$HOME/.local/share/tokyo-indie-wiki"
bin="$store/$name/bin"

if [ ! -x "$bin/node" ]; then
  url="https://nodejs.org/dist/v$version"
  mkdir -p "$store" || fail "Node.jsの保存先を作れない"
  tmp="$(mktemp -d "$store/tmp.XXXXXX")" || fail "一時フォルダを作れない"
  trap 'rm -rf "$tmp"' EXIT
  curl -fsSL --retry 3 --max-time 240 -o "$tmp/$name.tar.gz" "$url/$name.tar.gz" &&
    curl -fsSL --retry 3 --max-time 60 -o "$tmp/SHASUMS256.txt" "$url/SHASUMS256.txt" ||
    fail "Node.js $version をnodejs.orgから取得できない"
  expected="$(awk -v file="$name.tar.gz" '$2 == file { print $1 }' "$tmp/SHASUMS256.txt")"
  actual="$(sha256sum "$tmp/$name.tar.gz" | cut -d ' ' -f 1)"
  [ -n "$expected" ] && [ "$expected" = "$actual" ] ||
    fail "Node.js $version のチェックサムが一致しない"
  tar -xzf "$tmp/$name.tar.gz" -C "$tmp" && rm -rf "${store:?}/$name" && mv "$tmp/$name" "$store/$name" ||
    fail "Node.js $version を展開できない"
fi

export PATH="$bin:$PATH"
# 以降にClaudeが実行するコマンドにも同じNode.jsを使わせる。
if [ -n "${CLAUDE_ENV_FILE:-}" ]; then
  echo "export PATH=\"$bin:\$PATH\"" >> "$CLAUDE_ENV_FILE"
fi

# 依存関係の定義と版が前回の成功時と同じなら、再インストールを省く。
stamp=node_modules/.cloud-setup
if ! cat .nvmrc .npmrc package.json package-lock.json | cmp -s - "$stamp"; then
  rm -f "$stamp"
  npm ci --ignore-scripts --no-audit --no-fund >&2 || fail "npm ciが失敗した"
  cat .nvmrc .npmrc package.json package-lock.json > "$stamp"
fi

echo "クラウド環境の準備が完了: Node.js $(node --version)、依存関係はインストール済み。"
