# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| ndg_gpt_20260710 | `fromGPT/packages/nature_danger_gang_release_catalog_partial.zip` | `fromGPT/extracted/nature_danger_gang_release_catalog/` | received | 2026-07-12 | reviewed |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| ndg_gpt_20260710 | releases 21、track instances 71、works 37 | 本人名義、参加、リミックス、ライブ、映像候補 | 行ごとにURL | verified / partially_verified | この表記を引き継がない。 |

## 正本との差分・追加調査結果・採否

| 対象 | 結果 | 採否 | 対応先 |
|---|---|---|---|
| 主要20作品 | 既存資料とBandcamp、P-VINE、OTOTOY等を照合 | adopted / partial | release-index.md |
| THE BEST OF NDG+α LP | デジタル版と近い題名、LP曲順未確認 | merged_as_edition | edition-index.md |
| THIS IS BONUS HARDCORE、VOGOMATE | 関与範囲または曲名が未確認 | unresolved | unresolved.md |
| MV候補 | 当時告知で制作実態を確認。ライブ映像は除外。 | adopted / excluded | video-index.md |

## 新確定ゲート再照合（2026-07-19）

| 入力範囲 | 正本との照合 | 採否 |
|---|---|---|
| 本人名義・参加・リミックス・ライブ候補 | Bandcamp、P-VINE、OTOTOY等で20作品・7版・38曲を再照合。 | 確認済み主張を採用 |
| LP・会場限定・VOGOMATE候補 | 曲順・関与範囲が未確定のものを未確認事項へ分離。 | `unresolved` |
| 映像候補 | YouTube公開を確認できる独立映像3件を採用。Vimeoのみのフィッシャーキング、ライブ映像を除外。 | `adopted` / `excluded` |
| 画像 | 20作品の掲載元と公開利用`unknown`を個別に記録。 | 入力外として追加調査 |
