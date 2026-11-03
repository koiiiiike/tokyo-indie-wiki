# Negicco：外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| input_negicco_001 | `fromGPT/packages/negicco_release_catalog_partial.zip` | `fromGPT/extracted/negicco_release_catalog_partial/negicco_release_catalog/` | extracted | 2026-07-12 | incorporated |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| input_negicco_001 | releases 115行、track_instances 213行、works 121行 | 本人名義、共同、参加、映像、メンバーソロが混在 | 行ごとにURLがある場合とない場合が混在 | verified／partially_verified等 | 確認状態・confidenceは引き継がない |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| input_negicco_001 | 初期盤、媒体違い、映像、参加・ソロ作品 | 公式カタログで名義・日付・媒体を確認、曲順・クレジット・映像・画像を追加探索 | 公式DISCOGRAPHY、公式VIDEO、公式告知、旧パイロット資料 | verified |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| input_negicco_001 | 本人名義の音源・共同名義 | primary／collaboration 72行 | 同名の媒体違いを統合。レビュー時の公式カタログ再走査で入力外の2025年7インチ2作も追加し、49作品・73音源版へ | 採用 | merged_as_edition | `release-index.md`、`edition-index.md`、`source_negicco_music_008`、`source_negicco_music_009` |
| input_negicco_001 | 映像12行 | video | 公式Blu-ray/DVD一覧と照合 | 採用 | adopted | 映像12作品として個別化 |
| input_negicco_001 | 参加25行 | participation | 本人名義作品ではない | 索引外 | out_of_scope | 将来の参加作品調査候補 |
| input_negicco_001 | メンバーソロ | member_solo_related | 本体名義ではない | 索引外 | out_of_scope | 個人名義の別調査対象 |
| input_negicco_001 | 2003年「恋するねぎっ娘」 | 2003-01-01 | 結成月との時系列矛盾を解消できない | 未確定 | unresolved | `unresolved.md` |

## 新確定ゲート再照合（2026-07-19）

| 入力範囲 | 正本との照合 | 採否 |
|---|---|---|
| 本人・共同名義と媒体差 | 49音源作品・12映像作品、85版、123曲名文字列を公式カタログで照合し、媒体差を版へ分離。 | 確認済み主張を採用 |
| 参加25件・メンバーソロ | 本体名義の正本外として分離。 | `out_of_scope` |
| 2003年候補・初期盤 | 時系列矛盾・書誌未確定を未確認事項と探索先へ残す。 | `unresolved` |
| 公式楽曲映像・画像 | 独立制作と確認できた映像3件、画像61参照を公式資料から独立に確認。 | 入力外として追加調査 |
