# イベント調査ゴールの運用手順

## 目的

管理者が複数のイベントを継続的に調査・記事化する運用を明示的に依頼した際に、対象範囲の拡大、未確認の開催回、資料の消失によって作業の完了条件が曖昧になることを防ぐ。

通常の外部PRにはこのバッチ運用を適用しない。資料一件、特定開催回の訂正、記事案一本でも[参加方法](../CONTRIBUTING.md)に沿って提出でき、ゴールの作成、全開催回の完成、全体の進捗更新は不要である。最終的な記事化と公開は管理者が行う。

Codexのゴール作成を明示的に依頼された場合は、ここで固定した一つの調査バッチが完了したときだけ完了にする。継続調査の依頼だけからゴール作成を推定しない。以下は管理者のバッチ運用に適用する。

## 正本の役割

- `editorial/event-list.md`：候補と優先順位。実作業の状態は管理しない。
- `editorial/article-progress.md`：親イベント記事の作業状態の正本。
- `research/events/<event-slug>/scope.md`：今回の対象範囲と完了条件。
- `research/events/<event-slug>/editions/README.md`：開催回ごとの調査・記事状態の正本。
- `research/events/<event-slug>/unresolved.md`：未確認事項、資料間の不一致、次回へ持ち越す問いの正本。

同じ状態を複数のファイルへ複写しない。

## ゴール開始時

1. `templates/event-scope.md`を用い、今回の対象範囲と完了条件を`research/events/<event-slug>/scope.md`へ保存する。
2. 対象の親イベントを`editorial/article-progress.md`へ登録し、状態を`researching`にする。
3. `research/events/<event-slug>/`を作成し、`overview.md`、`editions/README.md`、`claims.md`、`sources.md`、`search-log.md`、`unresolved.md`を作成する。
4. 親記事と開催回記事の保存先・ページ名を決める。
5. ゴールの目的には、対象イベント、今回の開催回範囲、必要な成果物を明記する。

対象外の新候補や、調査中に見つかった別イベントは`editorial/event-list.md`へ候補として記録する。ただし、今回の対象スコープへ自動では加えない。

## 作業単位

- 一つの親イベントとその開催回群を一作業単位とする。
- 親イベントを切り替える前に、調査記録、開催回台帳、親記事の状態、`editorial/article-progress.md`を更新する。
- 開催回が多い場合、確認済みの開催回から記事化してよい。ただし、存在が示唆される未確認回を省略・不存在と扱わず、`unresolved.md`へ残す。

## 中断と再開

中断時には、少なくとも次を更新する。

- `search-log.md`：最後に確認した資料、次に調べる問い、探索先
- `unresolved.md`：解消していない論点
- `editions/README.md`：各開催回の実施確認と記事状態
- `article-progress.md`：親イベントの状態

再開時は、`article-progress.md`で`researching`または`research_and_writing`の親イベントを優先し、上記の調査記録を読んでから新しい検索を始める。

## 完了判定

一つの親イベントを`review_pending`へ進めるには、次を満たす。

- 対象の`scope.md`で定めた範囲を調査した。
- 親イベントの正式名称、主催、開催期間または確認できた開催範囲、特徴に根拠がある。
- 確認できた開催回を`editions/README.md`へ記録した。
- 記事化した開催回は、開催日、会場、出演者、出典を確認できる。
- 告知と実施の区別、未確認回、資料間の不一致を調査記録へ残した。
- 親記事・開催回記事が`editorial/event-article-review.md`の確認項目を満たす。

調査ゴールの完了は、「ウェブ上の全資料を発見した」ことを意味しない。開始時に固定した対象範囲について、確認済みの事実、未確認事項、出典、記事、レビューを揃えた状態を意味する。

資料の恒久的な不在により中心論点を確認できない場合は、探索先と不足資料を`unresolved.md`へ記録し、対象を`revision_needed`のまま残す。単に資料が見つかりにくいことを理由にゴールを完了・中断扱いにしない。
