# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `input_hand_gpt_001` | `fromGPT/packages/have_a_nice_day_release_research_package.zip` | `fromGPT/extracted/have_a_nice_day_release_research_package/` | 保存済み | 2026-07-11 | `incorporated` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `input_hand_gpt_001` | 47 release行、221 track instance、134 work | 初期配信〜2026年 | 個別OTOTOY等URL | high〜candidate | 入力のverifiedを継承しない。初出と配信日、同名版、録音同一性は再判定した。 |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `input_hand_gpt_001` | 47 release行 | 同名のデジタル、CD、Deluxeを含む | OTOTOY artist catalog、Bandcamp、KiliKiliVilla、Skream!を確認 | 44作品・46版 | `merged_as_edition` | `release-index.md`、`edition-index.md` |
| `input_hand_gpt_001` | Dystopia Romance 3.0（2015） | 独立candidate行 | OTOTOY記事は資金募集時の呼称を示すが書誌を確定できない | 除外候補 | `unresolved` | `unresolved.md` |

## 新確定ゲート再照合（2026-07-19）

| 入力範囲 | 正本との照合 | 採否 |
|---|---|---|
| 47 release行 | 同一内容の配信、CD、Deluxeを作品44件・版46件に分離・統合し、各個別作品ファイルと照合。 | 版として統合した部分のみ採用 |
| 221 track instance／134 work | 作品別曲順と楽曲索引134行の対応を確認。録音同一性・表記揺れは入力の状態を継承せず、`versions.md`へ未確認として分離。 | 確認済み曲順のみ採用 |
| 公式映像候補 | パッケージ由来の4件に加え、公式YouTube通常動画一覧を全期間で再照合し、採用19件の直接URL・個別映像調査を記録。 | 追加調査で採用 |
| Dystopia Romance 3.0 | 独立した版・曲順・発売日を確認できない。 | 候補として保留 |

## 未解決事項

1. 初期CD-RとCAMPFIRE返礼版、Dystopia Romance 3.0の書誌。
