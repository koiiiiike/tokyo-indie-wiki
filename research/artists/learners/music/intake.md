# LEARNERS：外部調査入力の照合

- 対象ID：`artist_0014`
- 最終更新日：2026-07-19

## 利用した入力

| 入力ID | 原本 | 受領状態 | 状態 |
|---|---|---|---|
| `gpt_release_package_20260709` | `fromGPT/packages/learners_release_research_package.zip` | 保存済み | `reviewed` |
| `legacy_artist_records` | `research/artists/learners/`直下の旧索引・補足・出典 | 保存済み | `reviewed` |

## 正本との差分・採否

| 入力ID | 対象 | 入力の主張 | 照合結果 | 採否 | 対応先 |
|---|---|---|---|---|---|
| `gpt_release_package_20260709` | 29リリース記録 | 作品・版・再発・映像作品を混在して収録 | 正本は20作品・28版へ分離 | `merged_as_edition` | `release-index.md`、`edition-index.md` |
| `gpt_release_package_20260709` | Absolute LEARNERS 200GIG at SHELTER | 2022-12-14、DVD、KKV-150D、24曲 | KiliKiliVilla公式ストアで確認 | `adopted` | 個別作品、索引、曲索引、画像索引 |
| `gpt_release_package_20260709` | カセット、スプリット、コンピ等 | 一部が`partially_verified`または`candidate` | 一次資料未確認の仕様・曲順は未確認事項に保持 | `unresolved` | `unresolved.md` |
| `legacy_artist_records` | 旧作品一覧・出典 | 移行元の調査結果 | `music/`正本と出典台帳へ照合済み | `adopted` | `sources.md`、各個別調査 |

## 未解決事項

1. 初期7インチ、スプリット、カセット、コンピの版・曲順は、現物または一次販売資料で再確認する。
