# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_los_20260709` | `fromGPT/packages/lucky_old_sun_release_catalog_partial.zip` | `fromGPT/extracted/lucky_old_sun_release_catalog/lucky_old_sun_release_catalog/` | 原本保持・展開コピー | 2026-07-12 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_los_20260709` | releases 21件、track instances 144件、works 78件 | 本人名義候補、LP・配信、周辺コンピ | ソースキーとURL一覧 | `verified`等 | 表記は確認状態を引き継がず、各主張を独立資料で照合した。 |

## 正本との差分・採否

| 対象 | パッケージの主張 | 追加調査結果・出典ID | 採否 | 対応先 |
|---|---|---|---|---|
| LP4件 | 独立リリース | 同一内容のLP仕様として確認 | `merged_as_edition` | `edition-index.md` |
| `mad&cute`配信/CD/LP | 3リリース | CDと配信は同一作品、LPは別版 | `merged_as_edition` | `release-index.md`、`edition-index.md` |
| `JAPAN VINTAGE V.A.` | 本体候補 | 篠原良彰責任監修の周辺作品で、ラッキーオールドサン名義曲を未確認 | `out_of_scope` | `release-index.md`除外欄 |
| 題名不明デモCD-R | 作品候補 | 実在言及はあるが題名・曲順未確定 | `unresolved` | `unresolved.md` |

## 追加調査の結論

パッケージ外も既存出典、NEWFOLK、流通資料、同時代報道、公式YouTube検索で全活動期間を確認した。正本は確認できた作品と版だけで構成し、初期デモCD-Rの推測曲順は採用していない。

## 新確定ゲート再照合（2026-07-19）

| 入力範囲 | 正本との照合 | 採否 |
|---|---|---|
| 本人名義候補・LP・配信 | 14作品・19版・68曲を再照合し、LP・媒体差は版へ分離。 | 確認済み主張を採用 |
| 周辺コンピ | Ykiki Beat等の周辺作品はラッキーオールドサン名義曲を確認できず索引外。 | `out_of_scope` |
| 題名不明デモCD-R | 実在言及だけを保持し、題名・曲順を推測しない。 | `unresolved` |
| 公式映像・画像 | 本人・kiti・NEWFOLKの投稿で11映像、公式・流通掲載で8画像参照を独立確認。 | 入力外として追加調査 |
