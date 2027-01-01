# 記事制作ツール

MarkdownからCosense記法への変換、記事検査、出力確認に使用するツールを置く。

変換本文は`exports/cosense/`、投稿マニフェストは`publishing/cosense/`へ保存する。実行ログを保存する場合は`.local/logs/cosense/`を使用する。これらは管理者のローカルデータとしてGit管理から除外する。通常の編集・形式検査では、これらのファイルやCosense認証は不要。

## 実行環境

検査・変換・テストはNode.jsとnpmを使用する。推奨版は[.nvmrc](../.nvmrc)の26.15.1。対応範囲は`package.json`の`engines.node`を正本とし、24系の24.24.0以降と26系の26.15.1以降を使用する。各系列の最新パッチ版へ更新する。`.npmrc`の`engine-strict=true`により、対応範囲外のNode.jsでのインストールは停止する。nvmを使用する場合はルートで`nvm install`、`nvm use`により推奨版を選択できる。テストではGitの除外設定も一時リポジトリで検証するため、Gitを使用できる環境が必要。

```sh
npm ci
npm run check
```

`npm test`は一時的な記事を使い、対象の選別、ページ名重複、記事の増減、再開時の対象更新を検査する。音源調査検査では、対象なし・引数不正が失敗することと、正常な対象の検査結果を確認する。投稿処理のテストでは変換エンジンとCosense CLIを置き換え、別のテストで実際の変換エンジンのタイトル・YouTube埋め込み・本文出力を確認する。実際の通信・投稿は行わない。

### Claude Codeのクラウドセッション

クラウドセッションの開始・再開時に、[準備スクリプト](../.claude/hooks/cloud-setup.sh)が次を自動で行う。起動設定は[.claude/settings.json](../.claude/settings.json)の`SessionStart`に置く。手元のセッションでは何もしない。

- `.nvmrc`の版のNode.jsをnodejs.orgから取得し、チェックサムを照合して`PATH`の先頭に加える。版はスクリプトに書かず、`.nvmrc`の更新に従う。
- CIと同じ`npm ci --ignore-scripts`で依存関係を準備する。`.nvmrc`、`.npmrc`、`package.json`、`package-lock.json`が前回の成功時から変わっていなければ省略する。

nodejs.orgとregistry.npmjs.orgへの接続が必要。失敗した場合もセッションは続き、原因がClaudeに伝わる。Cosense CLIと認証情報、Git対象外のローカルデータは準備しない。複数のリポジトリを開いたセッションと、claude.aiのプロジェクトのスレッドでは、リポジトリのフックが動かないため手動で準備する。仕様は[公式の案内](https://code.claude.com/docs/en/cloud-environments)を参照する。

## 文書・索引の検査とCI

`npm run docs:check`は、`.gitignore`に従って公開対象のMarkdownを読み取り、次を確認する。新しい共有フォルダも自動的に対象にし、子フォルダの`.gitignore`も適用する。Git初期化前でも実行できる。

- Markdownのファイルリンク・画像参照の実在と大文字・小文字。参照形式のリンクや括弧・空白を含むファイル名も解釈し、コード例のリンク文字列は対象にしない。
- 記事のH1とページ名の重複。管理用のREADME・AGENTS・CLAUDEは記事から除外する。
- 記事本文の内部リンク`[ページ名]`が[内部リンク一覧](../editorial/internal-links.md)に掲載されていること。コード、インラインコード、YouTube埋め込み行は対象外。一覧にあって記事で未使用のページ名はエラーにしない。
- 作品・楽曲の各正本が、保存先アーティストのREADMEから相対Markdownリンクで参照されること。その他の記事は、最も近い上位READMEから参照されること。分類や索引がコード表記だけでリンクされていない場合は、記事参照として数えない。
- 索引の`記事数：N件`と、固有の正本パス数の一致。共同名義の記事は参照先を数え、本文の複製を要求しない。
- 現行の案内・手順にある`npm run`のコマンド名と`package.json`の一致。

問題があればファイル名・行番号を表示し、終了コード`1`を返す。記事0件もエラーとする。生成物の保存、外部URLへの通信、Cosense CLIの呼び出しは行わない。外部URLの生存、同一ファイル内の見出しアンカー、HTML内のリンク、Wiki記法のリンク先ページがCosenseに実在するか、事実や出典の妥当性は検査しない。

調査記録からGit対象外の入力原本を指すリンクは来歴として件数を表示し、原本のないcloneでも検査できるようにする。他の文書からGit対象外へのファイルリンクはエラーとする。適用先を基準に書かれたイベント調査テンプレートの3リンクは、対応する元テンプレートの実在を確認する。これらの対応は`document-checks.mjs`に記載している。

`npm run check`は文書検査と`npm test`を続けて実行する。[GitHub Actions](../.github/workflows/check.yml)はpush・PR・手動実行を対象に、Node.js 24・26で`npm ci --ignore-scripts`、依存関係の脆弱性検査、文書検査、回帰テストを実行する。Node.jsは最低修正版を満たす範囲を指定し、`check-latest: true`で各系列の最新パッチ版を取得する。検査名は`Check (Node 24)`・`Check (Node 26)`で、mainのルールセットの必須チェックに登録している。系列を追加・削除するときはルールセットも更新する。mainへの記事の変更は別の[Cosense同期](../.github/workflows/cosense-sync.yml)が反映する。検査のworkflowのトークン権限は`contents: read`に限定し、checkoutの資格情報を残さない。Actionは確認したリリースのコミットSHAで固定している。管理者の作業台帳の状態や音源調査一式の完成を、通常のPRの合否へ適用しない。Actionsの定義は[GitHub公式の構文](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)も参照する。

## 依存関係の脆弱性検査

`npm run security:check`は`npm audit --audit-level=moderate`を実行し、開発用を含むロックファイルの依存関係をnpmレジストリの勧告と照合する。Moderate以上の検出または問い合わせ失敗で終了コードが非0になる。ネットワーク接続が必要なため、オフラインの`npm run check`とは別コマンドにする。Node.js本体の脆弱性はnpm auditの対象外なので、[Node.js公式のセキュリティ告知](https://nodejs.org/en/blog/vulnerability)も確認する。

`md2sb@6.0.3`の間接依存に対する修正は`package.json`の`overrides`で管理する。`gyazo-api`の旧`request`は保守されている互換forkの[`@cypress/request@4.0.1`](https://github.com/cypress-io/request)へ置換し、`form-data`の2系・4系と`qs`も修正版へ固定する。旧`request`を残すとその本体のSSRFや、古い`uuid`・`tough-cookie`の指摘が解消しない。Wikiの変換処理は`md2sb`の本文変換APIを使用し、これらのGyazoアップロード機能は使用しない。`enex2sb`経由の`htmlparser2@4`が使う`domutils`も、修正版の4系へ固定する。この経路はHTML・ENEXの変換用で、本文変換では読み込まれない。上流の依存更新後はoverrideの必要性を再確認する。互換性確認では変換結果と回帰テストを比較し、`npm audit fix --force`による旧版への自動変更は行わない。

## 公開操作用のCLI

管理者の公開操作には、別途[HelpfeelのCosense CLI](https://github.com/helpfeel/cosense-cli)を使用する。基準版は`@helpfeel/cosense-cli@1.14.2`で、CLI自身がNode.js 24以上を要求する。このプロジェクトでは対応範囲のNode.jsで次を実行する。

```sh
npm install -g @helpfeel/cosense-cli@1.14.2
cosense --version
cosense --help
```

他の版を使う場合は、`readPage`、`previewEdit --new --input-file`、既存ページ編集の`previewEdit --input-file`、`submitEdit`の引数と応答形式を各`--help`で確認する。CLIの認証と投稿は管理者の運用作業であり、通常のPR作業では不要。

投稿ツールはCLIへの入力に必要なMarkdown変換、対象の検証、投稿後の本文照合、進捗保存を担当する。全記事・アーティスト・イベントの一括投稿は`publish-all-to-cosense.mjs`を共用する。作品・楽曲の段階的投稿には`publish-music-to-cosense.mjs`を使用する。

保存先はコマンドごとに次のように分かれる。いずれもリポジトリのルートで実行する。

| コマンド | 変換本文 | 投稿マニフェスト |
|---|---|---|
| `cosense`、`cosense:all` | `exports/cosense/<記事の相対パス>.txt` | なし |
| `publish` | CLI入力用の一時ファイルのみ。終了時に除去 | なし |
| `cosense:sync` | CLI入力用の一時ファイルのみ。終了時に除去 | なし。同期済みの範囲はGitの`cosense-synced`タグで管理 |
| `publish:all` | `exports/cosense/<記事の相対パス>.txt` | `publishing/cosense/publish-all-manifest.json` |
| `publish:artists` | `exports/cosense/artists/<slug>.txt` | `publishing/cosense/publish-manifest.json` |
| `publish:events` | `exports/cosense/events/<イベントの相対パス>.txt` | `publishing/cosense/events/publish-events-manifest.json` |
| `publish:music` | `exports/cosense/music/releases/<artist>/<release>.txt`、`exports/cosense/music/songs/<artist>/<song>.txt` | `publishing/cosense/music/publish-music-manifest.json`。`--artist`指定時は同階層の`by-artist/<slug>/publish-music-manifest.json` |

記事の相対パスは`articles/`からのパスを指す。変換の`--stdout`と`--dry-run`、単一投稿の`--dry-run`は本文・マニフェストを保存しない。一括投稿の`--dry-run`はCLI照会と本文・マニフェストの保存を行う。

## 作品・楽曲調査のレビュー検査

レビューの一次検査として、音源調査ディレクトリの必須ファイル、作品索引からの個別作品ファイル参照、採用映像に対応する個別調査ファイルを検査する。

```sh
npm run music:check
npm run music:check -- --artist dygl
```

存在しないアーティスト、指定対象の`music/`がない場合、全体検査の対象が0組の場合はエラーで終了する。引数の誤入力も受け付けない。終了コードは正常時`0`、検査エラー・対象なしは`1`、引数エラーは`2`とする。全体検査では`music/`のあるアーティストだけを対象とするため、部分的な資料提供に空の調査一式を要求しない。

この検査は形式上の不備を発見するためのものであり、作品／版の判定、出典の適切さ、MV分類などの内容判断は代替しない。後者は`editorial/music-research-review.md`と各アーティストの`music/review.md`で確認する。

## Cosense記法への変換

変換エンジンにはMITライセンスの[`md2sb`](https://github.com/pastak/scrapbox-converter/tree/master/packages/md2sb)を使用する。依存パッケージはWikiのルートで`npm ci`により準備する。

全記事の変換を明示的に依頼された場合は、次を実行する。`README.md`・`AGENTS.md`・`CLAUDE.md`を除く`articles/`内のMarkdownが対象になる。`npm run cosense:all`も同じ対象を選ぶ。

```sh
npm run cosense
```

特定のファイルまたはディレクトリを指定する場合は、パスを引数に渡す。ディレクトリ指定でも`README.md`・`AGENTS.md`・`CLAUDE.md`は除外する。管理文書の明示指定、`articles/`外の指定、空の対象、H1ページ名の重複は変換前にエラーになる。変換・投稿は同じ記事選別処理を使用する。

```sh
npm run cosense -- articles/artists/cero.md
npm run cosense -- articles/artists
```

変換結果は元の階層を保って`exports/cosense/`以下へ`.txt`で保存する。変換結果をファイルへ保存せず確認する場合は、単一ファイルに`--stdout`を使用する。

変換時はMarkdownのH1をCosenseページのタイトル行として使用し、`md2sb`がH1へ付ける見出し装飾を自動的に除去する。

```sh
npm run cosense -- --stdout articles/artists/cero.md
```

対象だけを事前確認する場合は`--dry-run`を使用する。変換エンジンやCosense CLIは使用せず、記事の対象・見出し・重複を確認して一覧表示する。生成物や投稿マニフェストは保存しない。

```sh
npm run cosense -- --dry-run articles/artists
```

## Cosenseへの公開

指定した一つの記事をCosense記法へ変換し、Cosense CLIで新規ページとして公開する。事前に`cosense login https://scrapbox.io`で認証する。公開前のCLIプレビュー、確定応答、公開後の本文を照合する。

実行前に[`editorial/cosense-publishing.md`](../editorial/cosense-publishing.md)を参照する。

記事を公開する。

```sh
npm run publish -- articles/about-this-wiki.md
```

投稿せず、対象ページ名と行数だけを確認する場合は`--dry-run`を使用する。

```sh
npm run publish -- --dry-run articles/about-this-wiki.md
```

公開対象は一度に一記事、かつ`articles/`以下のMarkdownに限定する。CLIの新規作成プレビューでタイトルを確認し、既存の永続ページと同名なら確定しない。

## mainの差分の同期

`npm run cosense:sync -- --from <rev> [--to <rev>] [--dry-run]`は、二つのコミット間の`articles/`の追加・変更をCosenseへ反映する。既存ページはCosenseの本文がGitにある版と一致するときだけ行単位で更新し、Cosense側で編集されたページは`conflict`として残す。削除は報告だけを行う。管理者がGitを正と判断した場合は`--overwrite`でCosense側の編集を置き換え、`--create-missing`で見つからないページを作成する。`--path`で対象の記事を限定できる。ページ名の大文字・小文字だけが異なるページは別ページとして扱う。通常は[Cosense同期のworkflow](../.github/workflows/cosense-sync.yml)がmainへのpush時に実行する。手順と判断基準は[`editorial/cosense-publishing.md`](../editorial/cosense-publishing.md#mainマージ後の自動同期)を参照する。

## 全アーティスト記事の一括公開

`articles/artists/`直下の全記事（`README.md`・`AGENTS.md`・`CLAUDE.md`を除く）を変換し、既存ページの確認結果と投稿予定を表示する。記事数は固定しない。空の対象やページ名の重複は通信・保存前にエラーになる。

```sh
npm run publish:artists -- --dry-run
```

確認後、一括投稿を開始する。

```sh
npm run publish:artists
```

変換結果は`exports/cosense/artists/`、進捗は`publishing/cosense/publish-manifest.json`へ保存する。投稿は一件ずつ行い、CLIで本文一致を確認してから次へ進む。確定済みページはスキップし、ログイン・通信・照合の失敗時は停止する。同じコマンドを再実行すると、成功済みと既存ページを飛ばして残りから再開する。ただし過去の投稿・検証に失敗したページは、タイトル・本文が現在の変換結果と一致するまで失敗状態と理由を保持する。CLI入力に付ける末尾改行1個は、再取得時に空行として保持されるため許容する。それ以外の文字・空白・改行の差を一括して除去しない。`--dry-run`でも未解消の失敗があれば終了コード`1`を返す。この判定は全記事・イベント・作品・楽曲の一括投稿でも共通とする。

## 全記事の一括公開

`README.md`・`AGENTS.md`・`CLAUDE.md`を除く`articles/`配下の全記事を投稿する。Cosenseはページ名がプロジェクト内で一意であるため、投稿前に全H1タイトルの重複を検査する。

```sh
npm run publish:all -- --dry-run
npm run publish:all
```

進捗は`publishing/cosense/publish-all-manifest.json`へ保存する。投稿はCLIのみで行い、ブラウザタブは操作しない。

再開時も同じ投稿コマンドを使用する。直前の事前照合結果を再利用する運用では`npm run publish:all -- --skip-preflight`を使用できる。保存済みマニフェストがない場合は停止する。未処理・失敗対象は書き込みの直前にもページ状態を確認し、既存ページを上書きしない。端末セッションから切り離す実行やログの保存は運用環境側で管理する。

## アルバム・楽曲記事の一括公開

アルバムと公式映像対象楽曲の記事だけを投稿する場合は、専用コマンドを使う。`articles/releases/`と`articles/songs/`以下が対象で、`README.md`・`AGENTS.md`・`CLAUDE.md`は除外する。共同名義の楽曲も本文の正本は一つとし、投稿時だけ特例で重複を除外する仕組みは使わない。

```sh
npm run publish:music -- --dry-run
```

保存先アーティストごとの試投稿・段階的投稿には`--artist`を使う。対象はそのスラッグの`articles/releases/<slug>/`と`articles/songs/<slug>/`に実在する正本だけで、READMEの参照先は追加収集しない。片方のディレクトリだけでもよいが、対象記事が0件なら停止する。アルバム、楽曲の順で処理し、マニフェストは保存先アーティストごとに記録する。

```sh
npm run publish:music -- --artist sham-cats --dry-run
npm run publish:music -- --artist sham-cats
```

共同名義曲は正本を保存したアーティストの処理に含める。例えばHorizonはAlfred Beach Sandal、白い光の朝には平賀さち枝の配下が対象となる。全体投稿では全正本を一度ずつ扱う。`shared`を特別扱いする機能はない。直前の事前照合結果を再利用して全対象を再開する場合は`npm run publish:music -- --skip-preflight`を使う。

記事の整理やパス変更後は、通常の`--dry-run`で現在の対象とCosenseの状態を照合してから再開する。削除・移動した旧パスを過去のマニフェストから投稿対象へ復活させない。

作品・楽曲投稿は、個別の投稿失敗を記録して次の記事へ進む。ページが未保存と確認できた失敗は`failed`、永続ページのタイトル・本文が一致しない場合や保存後の再取得ができない場合は`unverified`とする。最後の集計に両方の件数を表示し、未解消の失敗・照合未完了が一件でもあれば終了コード`1`を返す。

失敗後は同じコマンドで再開できる。過去の失敗理由はdry-runや再開だけでは消さず、同じページ名の元記事が変更されても引き継ぐ。永続ページへの再投稿は行わず、現在のMarkdownから変換したタイトル・本文との完全一致を確認したときだけ`published`へ変更し、エラーを解消する。照合できない項目は`unverified`と理由を保持する。dry-runでも未解消の失敗・照合未完了があれば終了コード`1`を返す。失敗履歴のない既存ページは従来どおり`existing`としてスキップする。

投稿コマンドは同名の確定済みCosenseページに追記しない。重複が発生した場合は、正本・Cosense本文・リンク先を照合して今回作成した完全重複ページだけを削除対象として記録する。Markdown正本や既存記事は削除しない。

## イベント記事の投稿

`articles/events/`以下の現在の記事を収集し、ページ名と既存ページを確認する。記事数は固定せず、管理文書を除外し、空の対象や重複タイトルを通信前に拒否する。

```sh
npm run publish:events -- --dry-run
npm run publish:events
```

共通の一括投稿処理を使い、既存ページをスキップする。進捗は`publishing/cosense/events/publish-events-manifest.json`へ保存し、失敗後は同じコマンドで再開する。変換本文は`exports/cosense/events/`へ保存する。

変換コマンドの`--dry-run`と、一括投稿用の`--dry-run`は用途が異なる。一括投稿用はCLIによる照会と変換本文・投稿記録の保存を行う。通常のPR確認には、通信・保存をしない`npm run cosense -- --dry-run`と`npm test`を使用する。
