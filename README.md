# 東京インディーWiki

主に2010年代の東京を中心に、東京インディーと呼ばれた音楽文化圏を調べ、Cosenseで公開するWikiです。このリポジトリでは、掲載用の記事・記事案と、その根拠となる調査記録を分けて管理します。

- 公開先：[東京インディーWiki](https://scrapbox.io/tokyo-indie/)
- GitHub：[koiiiiike/tokyo-indie-wiki](https://github.com/koiiiiike/tokyo-indie-wiki)
- 記事を読む：[articles/README.md](articles/README.md)
- 訂正・調査・記事追加に参加する：[CONTRIBUTING.md](CONTRIBUTING.md)
- 保存先とGit管理範囲を確認する：[フォルダ構成と管理方針](editorial/repository-layout.md)
- 再利用の条件を確認する：[ライセンス](LICENSE.md)

## 加筆・修正を歓迎します

記事への加筆・修正や情報提供を、プルリクエスト（PR）で歓迎しています。誤字の修正、出典の追加、事実関係の訂正など、小さな変更でも気軽に送ってください。新しい記事の提案や、資料だけの提供も歓迎します。完成記事や対象全体の調査を用意する必要はありません。

事実の追加・訂正には、確認できる出典を添えてください。いただいた内容は管理者が確認し、必要に応じて追加検証・編集を経てCosenseの記事へ反映します。保存先・出典の残し方・確認方法は[参加方法](CONTRIBUTING.md)をご覧ください。mainへマージされた記事の追加・変更は、自動同期でCosenseへ反映されます（[Cosense公開手順](editorial/cosense-publishing.md#mainマージ後の自動同期)）。Cosense側で直接編集されたページは上書きせず、管理者が確認します。

## フォルダ構成

```text
.
├── articles/       掲載用の記事・記事案のMarkdown正本
├── research/       主張・出典・検索経過・未確認事項
├── editorial/      編集規約・作業手順・進捗
├── concepts/       東京インディーの定義・範囲・時代区分
├── methodology/    調査方法・検証状態の定義
├── templates/      記事・調査記録のテンプレート
├── tools/          検査・変換・投稿ツール
├── .github/        PRテンプレート・CI
├── LICENSES/       ライセンスの全文
├── LICENSE.md      ライセンスの適用範囲・第三者の権利
├── AGENTS.md       AI支援で作業するときの指示
├── CLAUDE.md       Claude Code向けにAGENTS.mdを読み込む入口
├── .claude/        Claude Codeの共有設定・クラウド環境の自動準備
├── .nvmrc          推奨Node.js版
├── .npmrc          Node.js対応範囲のインストール時検査
├── package.json
└── package-lock.json
```

Gitには、共同編集に必要な記事、調査記録、規約、テンプレート、ツールを含めます。`research/`には未確認事項や資料間の相違も残すため、確定した事実と区別して参照してください。

`fromGPT/`、`exports/`、`publishing/`、`bk/`、`.local/`、`research/legacy/`は、各フォルダの案内READMEも含めてGit管理から除外します。依存パッケージ、認証情報、ブラウザプロファイル、端末の実行ログも含めません。除外対象はcloneで復元できないため、必要な原資料や投稿状態は管理者が別途バックアップします。

調査の`search-log.md`や`review.md`は、検索範囲、採否の理由、残課題を共有する記録としてGitに含めます。`editorial/`の進捗表は管理者の一括調査・記事制作に使います。通常のPRで管理者の作業キューを引き継ぐ必要はありません。

## 修正する場所

| 変更内容 | 保存先 |
|---|---|
| 掲載用の記事・記事案 | `articles/` |
| 事実の根拠、資料間の相違、未確認事項 | 対象に対応する`research/` |
| 文体・リンク・調査手順のルール | `editorial/`、`methodology/` |
| 調査対象の定義・範囲 | `concepts/` |
| 記事や調査のひな形 | `templates/` |
| 検査・変換の処理 | `tools/` |

作品記事は`articles/releases/<artist-slug>/`、楽曲記事は`articles/songs/<artist-slug>/`へ置きます。その他の分類は[記事索引](articles/README.md)を参照してください。

## 手元で確認する

リポジトリのルートで次を実行します。Node.jsとnpm、テスト用のGitが必要です。推奨Node.js版は[.nvmrc](.nvmrc)の26.15.1で、対応範囲は24系の24.24.0以降と26系の26.15.1以降です。各系列の最新パッチ版を使用してください。依存パッケージはロックファイルに合わせて準備します。

```sh
npm ci --ignore-scripts
npm run check
npm run security:check
```

`npm run check`は、公開対象Markdownのファイルリンク、記事のH1・ページ名重複、記事索引の参照漏れ・作品・楽曲索引の件数と、ツールの回帰テストを実行します。文書だけの確認は`npm run docs:check`、回帰テストだけなら`npm test`を使います。出典の妥当性や記事内容は別途確認します。

`npm run security:check`はnpmレジストリへ問い合わせ、依存パッケージにModerate以上の既知の脆弱性があれば失敗します。依存関係の準備後は、文書検査と回帰テストをオフラインで実行できます。[CI](.github/workflows/check.yml)もNode.js 24・26の最新パッチ版でこれらの検査を実行します。Cosenseの認証・通信・投稿は行いません。

既存の作品・楽曲調査一式を変更する場合は、対象アーティストの形式検査も行います。例えばシャムキャッツの調査を変更する場合は次を使います。

```sh
npm run music:check -- --artist sham-cats
```

新規対象への資料の部分提供には、調査一式や空の台帳を用意する必要はありません。検査範囲と例外は[参加方法](CONTRIBUTING.md)と[ツールの案内](tools/README.md)を参照してください。

管理者がCosenseへ投稿するときは、対応範囲のNode.jsと別途導入する`@helpfeel/cosense-cli`が必要です。通常のPR参加にはCLIや認証は不要です。管理者の操作は[Cosense公開手順](editorial/cosense-publishing.md)を参照してください。

## ライセンス

本プロジェクトが作成した文章とコードには、次のライセンスを適用します。

| 対象 | ライセンス |
|---|---|
| 記事、調査記録、編集規約、テンプレート、READMEなどの文章 | [CC BY-SA 4.0（表示-継承 4.0 国際）](https://creativecommons.org/licenses/by-sa/4.0/deed.ja) |
| ツール、テスト、実行設定、文書内のコード例 | [MIT License](LICENSES/MIT.txt) |

文章は、適切なクレジット、ライセンスへのリンク、変更の表示などを条件に、営利目的を含めて再利用できます。改変した文章を配布する場合は、同じライセンスまたは互換ライセンスで共有してください。コードの再配布ではMITの著作権表示・許諾文を保持してください。

引用文、歌詞、写真、ジャケット画像、ロゴ、参照先の記事・映像、依存パッケージなど第三者の著作物には、それぞれの権利・利用条件が適用されます。本プロジェクトのライセンスで一括して再利用を許諾するものではありません。適用範囲、全文、PRで提供する変更の扱いは[LICENSE.md](LICENSE.md)と[参加方法](CONTRIBUTING.md)を参照してください。
