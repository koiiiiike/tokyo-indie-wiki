# NOT WONK：外部調査入力の照合

- 対象ID：`artist_0013`
- 最終更新日：2026-07-19

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_release_package_20260709` | `fromGPT/packages/not_wonk_release_research_package.zip` | ZIP内の`summary.md`、`releases.json`、`works.json`、`track_instances.json` | 保存済み | 2026-07-19 | `reviewed` |
| `legacy_artist_records` | `research/artists/not-wonk/discography.md`、`article-discography-supplement.md`ほか | `music/`各索引・個別調査 | 保存済み | 2026-07-19 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_release_package_20260709` | 作品候補、版・トラック実例、入力側の出典一覧 | 2012年デモから2026年作まで | 行ごとに異なる | `verified`等を含む | 入力の「release」は作品と版を混在させるため、その件数を正本の作品数に流用しない。 |
| `legacy_artist_records` | 旧作品一覧、記事用補足、旧検索・出典記録 | 旧調査範囲 | 文書ごとに異なる | なし | 移行元であり、正本の根拠は`music/sources.md`と個別調査で再確認する。 |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_release_package_20260709` | 作品・版の総数 | 作品／版を混在したレコード群 | 公式discography、KiliKiliVilla、FRIENDSHIP.、TuneCore、Bandcamp、iTunes APIを既存調査で照合 | 32作品・確認済み38版 | `merged_as_edition` | `release-index.md`と`edition-index.md`へ分離。 |
| `gpt_release_package_20260709` | 初期デモ・カセット・スプリット | 曲名・曲順に未検証候補を含む | 公式・流通・中古資料の探索でも一部曲順は未発見 | 未確認行を`song-index.md`と`unresolved.md`に保持 | `unresolved` | 曲名を推測で正本へ採用しない。 |
| `gpt_release_package_20260709` | LP・物理盤等の追加仕様 | 版候補・仕様差を含む | 個別の公式／販売資料で確認できたものだけ採用 | `edition-index.md`の38確認済み版と候補1版 | `merged_as_edition` | 同一作品を重複計上しない。 |
| `legacy_artist_records` | 既存作品・補足情報 | 移行前の調査結果 | `music/`以下の索引・個別調査・出典へ照合済み | 32作品を個別ファイル化 | `adopted` | 旧資料は保存し、正本を置換しない。 |

## 未解決事項

1. 外部入力に残る初期CD-R、カセット、7インチの曲順・物理仕様は、現物または当時の販売・告知資料でのみ確定する。探索先は`unresolved.md`を参照。
