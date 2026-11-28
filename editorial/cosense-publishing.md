# Cosense公開手順

## 目的

`articles/`のMarkdown正本から、指定された一記事または全記事をCosenseの`tokyo-indie`プロジェクトへ新規投稿する。公開はユーザーから明示的に依頼された場合だけ行う。

公開先：<https://scrapbox.io/tokyo-indie/>

投稿マニフェストは`publishing/cosense/`、変換本文は`exports/cosense/`へ保存する。実行ログを保存する場合は`.local/logs/cosense/`を使用する。いずれもGit管理から除外する。管理者のローカル環境で別途保全し、PRには含めない。

## 実行環境と対象

通常の検査・変換の対応範囲はNode.js 22系の22.23.4以降と24系の24.22.2以降で、各系列の最新パッチ版を使用する。推奨版は[.nvmrc](../.nvmrc)の24.22.2。公開ツールの基準CLIは[HelpfeelのCosense CLI](https://github.com/helpfeel/cosense-cli)の`@helpfeel/cosense-cli@1.14.2`で、CLI自身はNode.js 24以上を要求する。このプロジェクトの公開操作には対応範囲のNode.js 24系を使用する。

```sh
npm ci
npm install -g @helpfeel/cosense-cli@1.14.2
cosense --version
cosense --help
```

変換と投稿は共通の記事選別を使い、`articles/`内のMarkdown本文だけを対象にする。`README.md`と`AGENTS.md`は除外する。空対象・不正なパス・見出しのない記事・重複ページ名は、投稿の通信や出力保存に進む前に停止する。記事数の固定値は使用しない。

同じページの本文は一つの正本へまとめ、関係するアーティストの索引から参照する。正本パスの変更後は通常の`--dry-run`を行い、現在の対象とCosense上の状態を確認してから再開する。投稿マニフェストの過去の行を根拠に旧パスを復活させない。

一括投稿用の`--dry-run`はCLIによる照会と変換結果・マニフェストの保存を行う。単一投稿の`--dry-run`は変換して対象と行数を表示するだけで、通信・保存は行わない。通常のPRのオフライン確認には`npm run cosense -- --dry-run`と`npm test`を使用する。コマンド別の保存先は[ツールの案内](../tools/README.md)を参照する。

## 基本コマンド

投稿前に対象を確認する。

```sh
npm run publish -- --dry-run articles/about-this-wiki.md
```

問題がなければ投稿する。

```sh
npm run publish -- articles/about-this-wiki.md
```

公開処理は一度に一記事だけを受け付ける。ディレクトリや複数ファイルを渡さない。

## 全アーティスト記事の一括公開

全アーティスト記事を投稿する場合は、最初にdry-runで変換結果と既存ページの状態を一括確認する。

```sh
npm run publish:artists -- --dry-run
```

問題がなければ投稿する。

```sh
npm run publish:artists
```

対象は`articles/artists/`直下の現在のMarkdown記事で、`README.md`と`AGENTS.md`は除外する。変換結果は`exports/cosense/artists/`、進捗は`publishing/cosense/publish-manifest.json`へ保存される。タイトルには各MarkdownのH1を使用する。

投稿は一件ずつ、CLIプレビュー・確定・本文一致確認の順に進める。確定済みページはスキップする。途中で失敗した場合はそこで停止し、CLI認証状態や通信を確認した後、同じコマンドを再実行する。

## 全記事の一括公開

`README.md`と`AGENTS.md`を除く`articles/`配下の全Markdown記事を対象にする。実行前に同名タイトルがないことを検査し、同じCosenseページ名になる記事があれば投稿しない。

```sh
npm run publish:all -- --dry-run
npm run publish:all
```

変換結果は`exports/cosense/`、進捗は`publishing/cosense/publish-all-manifest.json`へ保存される。投稿はCosense CLIの新規作成プレビュー、確定、本文照合を一件ずつ行う。途中失敗時はマニフェストに従って未完了分から再開する。

直前の事前照合結果を再利用して再開する場合は、次を使う。通常は同じ投稿コマンドを再実行し、既存ページの状態を再確認する。

```sh
npm run publish:all -- --skip-preflight
```

進捗は`publishing/cosense/publish-all-manifest.json`で確認する。端末セッションから切り離す実行やログの保存は運用環境側で管理する。同じ範囲の投稿処理を二重起動しない。

## イベント記事の一括公開

`articles/events/`以下を対象に、全記事・アーティストと共通の一括投稿処理を使用する。

```sh
npm run publish:events -- --dry-run
npm run publish:events
```

既存ページはスキップする。変換本文は`exports/cosense/events/`、進捗は`publishing/cosense/events/publish-events-manifest.json`へ保存される。途中で失敗した場合は同じコマンドで再開する。

## アルバム・楽曲記事の段階的公開

アルバム・楽曲記事だけを投稿するときは、`publish:all`を使わず、専用の`publish:music`を使う。対象は`articles/releases/`と`articles/songs/`以下のMarkdownで、`README.md`と`AGENTS.md`は除外する。共同名義曲も、索引が参照する一つの正本だけを扱う。

まず全対象の変換、ページ名重複、既存Cosenseページを確認する。

```sh
npm run publish:music -- --dry-run
```

保存先アーティスト単位の試投稿または段階的投稿では、対象スラッグを指定する。収集対象はそのスラッグの作品・楽曲ディレクトリ内の正本だけで、READMEのリンク先は追加収集しない。アルバムが先、楽曲が後になる。各保存先アーティストのマニフェストは分離して保存されるため、失敗後は同じコマンドで再開する。

```sh
npm run publish:music -- --artist sham-cats --dry-run
npm run publish:music -- --artist sham-cats
```

共同名義曲は正本を保存したアーティストの処理に含める。HorizonはAlfred Beach Sandal、白い光の朝には平賀さち枝が保存先である。全体投稿はすべての正本を一度ずつ扱う。`shared`という特別な投稿範囲は設けない。

全対象の直前の事前照合結果を再利用して再開する場合は、次を使う。

```sh
npm run publish:music -- --skip-preflight
```

全体のマニフェストは`publishing/cosense/music/publish-music-manifest.json`、アーティスト別のマニフェストは`publishing/cosense/music/by-artist/<slug>/publish-music-manifest.json`に保存される。

作品・楽曲投稿は個別の失敗を記録して次の記事へ進み、最後に集計する。ページの未保存が確認できた失敗は`failed`、永続ページのタイトル・本文不一致や保存後の再取得不能は`unverified`とする。どちらかが一件でも残る場合は終了コード`1`を返す。

dry-runや再開でも過去の失敗理由を保持する。同じページ名の元記事を変更した場合も、現在の変換結果との照合を必要とする。失敗した対象の永続ページは上書きせず、タイトル・本文が完全一致したときだけ`published`としてエラーを解消する。再照会でページの存在だけが分かっても成功と表示しない。失敗履歴のない既存ページは`existing`としてスキップする。dry-runでも未解消の`failed`・`unverified`があれば終了コード`1`を返す。

同名の確定済みページや正規記事との重複が見つかった場合、投稿コマンドは追記せず停止または`existing`として記録する。誤って今回作成した完全重複ページを削除する必要があるときは、削除前に正本・Cosense本文・リンク先を照合し、削除対象と残す正規ページをマニフェストまたは作業記録に残す。既存記事、調査記録、Markdown正本は削除しない。

## mainマージ後の自動同期

`articles/`を変更したコミットがmainへ入ると、[Cosense同期のworkflow](../.github/workflows/cosense-sync.yml)が`npm run cosense:sync`を実行し、記事の追加・変更をCosenseへ反映する。同期の範囲は`cosense-synced`タグのコミットから現在のmainまでとし、同期が成功したときだけタグを現在のコミットへ進める。失敗した範囲は次のpushまたは手動実行で再び対象になる。

記事ごとの扱いは次のとおり。

- 追加：新規ページを作成する。同名ページがあり本文が一致すれば反映済みとし、異なれば停止する。
- 変更：Cosenseの本文が、範囲の開始時点または範囲内のコミットにあった版の変換結果と一致するときだけ、行単位で更新する。変更のない行は行IDと編集履歴を保つ。H1の変更はページ名の変更として扱う。
- Cosense側で直接編集されたページ、見つからないページ、変更後のページ名が別ページで使われている場合は更新せず`conflict`として報告する。
- Cosenseのページ名は大文字・小文字を区別せずに解決される。例えば旧ページ名`COSMOS`で照会すると別の曲の`cosmos`が返ることがある。ページ名が完全に一致しないページは別ページとして扱い、編集しない。
- 削除：Cosenseのページは削除せず`deleted-in-git`として報告する。削除は管理者が手作業で判断する。
- 改題したページへの他ページからのリンクは張り替えない。必要な場合はCLIの`replaceLinks`で別途対応する。

`conflict`または`failed`が一件でもあれば終了コード`1`を返し、タグは進まない。管理者はCosenseのページをGitのいずれかの版へ戻すか、Cosense側の編集をMarkdown正本へ取り込むPRをマージしてから再実行する。

Gitの正本を正とする判断をした場合は、管理者が次の指定で実行する。mainへのpushによる自動実行では使用しない。

- `--overwrite`：Cosense側で編集されたページを現在の記事で置き換える。
- `--create-missing`：変更された記事のページがCosenseにない場合に新規作成する。
- ページ名の大文字・小文字だけが異なる別ページとの衝突は、どちらを指定しても`conflict`のまま残す。

workflowの手動実行では`overwrite`・`create_missing`の入力で同じ指定ができる。先に`dry_run`のまま実行し、対象を確認する。ローカルで特定の記事だけを対象にする場合は`--path articles/<記事>.md`を記事ごとに指定する。

```sh
npm run cosense:sync -- --from cosense-synced --dry-run --overwrite --path articles/artists/mitsume.md
```同期は何度実行しても反映済みのページを再編集しない。

ローカルで確認する場合は、mainを取得した状態で次を実行する。`--dry-run`はCosenseのページを照会して予定を表示し、編集しない。`--to`は省略時にHEADとなり、チェックアウト中のコミットだけを指定できる。ページの照会は`--concurrency`（既定4、1〜16）件ずつ並行して行い、編集は常に一件ずつ行う。CosenseがHTTP 429（要求過多）を返した照会は、待ち時間を延ばしながら再試行する。

```sh
npm run cosense:sync -- --from cosense-synced --dry-run
```

### 初回設定

1. GitHubのEnvironment `cosense`を作成し、Cosense CLIのPATをsecret `COSENSE_PAT`として登録する。必要に応じて承認者を設定する。編集はPATの持ち主の名前で記録される。
2. 全記事の`publish:all -- --dry-run`などでGitの正本とCosenseの差を確認し、差を解消する。
3. Cosenseと一致しているmainのコミットに`cosense-synced`タグを付けてpushする。タグがない場合、workflowは停止する。

```sh
git tag cosense-synced <commit>
git push origin refs/tags/cosense-synced
```

手動実行（workflow_dispatch）は既定で`dry_run`が有効で、タグを動かさない。`from`を指定すると開始コミットを変更できる。

## 投稿の仕組み

`tools/publish-to-cosense.mjs`は次の順で処理する。

1. Markdownを`md2sb`でCosense記法へ変換する。
2. MarkdownのH1をページタイトルとして使う。
3. Cosense CLIで同名ページの状態を確認する。
4. Cosense CLIで新規作成のプレビューを作り、タイトルがMarkdownのH1と一致することを確認する。
5. CLIで確定後、本文を再取得して変換結果と一致することを確認する。

Cosense CLIの認証情報を使う。認証トークンはCLIの設定領域にのみ保存し、リポジトリへ保存しない。

## ログインが必要な場合

投稿前に、ユーザー自身が`cosense login https://scrapbox.io`でCosense CLIへ認証している必要がある。

CLIが認証エラーを返した場合は、作業しているAIエージェントが認証を代行しようとせず、ユーザーへ次のように依頼する。

> 別のターミナルで`cosense login https://scrapbox.io`を実行してCosense CLIへ認証し、完了したら教えてください。

ユーザーから認証完了の返答を受けた後、同じ公開コマンドを再実行する。基準CLIはPATまたはサービスアカウントを設定する方式である。資格情報をチャットやリポジトリへ貼り付けず、ユーザー自身の端末でCLIの案内に従って設定する。

通信や投稿後の本文検証のタイムアウトは、認証エラーと区別する。マニフェストとCLIのエラーを確認し、ページの保存状態と本文を再照合する。タイムアウトだけを理由に再ログインを要求しない。

## 既存ページと未確定ページ

CLIの新規作成プレビューは、入力の1行目をページタイトルとして扱う。既存の確定ページへは投稿しない。

CLIの`readPage`で`persistent: false`のページは未確定として扱い、新規作成プレビューへ進む。プレビューが`create`であり、タイトルが一致することを確認してから確定する。`persistent: true`のページは、単一投稿では停止し、一括投稿では`existing`としてスキップする。

既存記事の更新は、ここに挙げた新規投稿用のスクリプトでは行わない。更新は[mainマージ後の自動同期](#mainマージ後の自動同期)の`cosense:sync`で行う。エラーを無視してURLを手動で開いたり、追記を強制したりしない。

## 成功と失敗の判断

次の表示が出たときだけ投稿成功とする。

```text
Published: https://scrapbox.io/tokyo-indie/<ページ名>
```

CLIプレビューが作成状態であり、確定応答のタイトルと、公開後にCLIで再取得した本文が変換結果と一致したときだけ成功とする。CLI入力に付けた末尾改行1個が空行として残る場合は同じ本文として扱う。それ以外の差分を`trim()`等で消して一致と判定しない。

全記事・アーティスト・イベント・作品・楽曲の一括投稿で、応答や初回の本文検証に失敗した場合は、再取得した永続ページのタイトル・本文が現在の変換結果と完全一致すれば保存済みとして回復できる。一致を確認できない間は`unverified`などの失敗状態と理由を残す。再実行や記事の修正だけでは失敗を消さず、`--dry-run`でも未解消の失敗があれば終了コード`1`を返す。失敗後の再開で`published`へ回復しても、その実行で新しいページを作成したことは意味しない。

主なエラーへの対応は次のとおり。

- `Page already exists; refusing to append`：確定済みページがある。投稿しない。
- CLIの認証エラー：ユーザーへ`cosense login https://scrapbox.io`の実行を依頼する。
- `Could not check existing page`：通信またはCosense側の問題。投稿せず、再確認する。
- `Only files below articles/ can be converted or published`、`Only targets within articles/ are supported`：`articles/`のMarkdown正本を指定し直す。

## 変換時の注意

- 変換ツールは`md2sb`によるH1の装飾を除去し、先頭行をMarkdownのH1と同じページタイトルにする。
- 楽曲の先頭YouTube埋め込みは、変換後も単独の`[URL]`を保つ。
- CLIの`--input-file`には、タイトル行と本文を含む変換結果全体を渡す。
