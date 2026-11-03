# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_stuts_20260710` | `fromGPT/packages/stuts_release_catalog_partial.zip` | `fromGPT/extracted/stuts_release_catalog_partial/stuts_release_catalog/` | `received` | 2026-07-12 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_stuts_20260710` | 93 release候補、322収録曲行、219 work候補 | 本人・共同名義50候補、外部ワーク43候補 | 公式MUSIC／WORKS等のページ単位中心 | verified等あり | 入力の状態を継承しない。未来LP、同内容の媒体違い、外部ワークを再分類する必要がある。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `gpt_stuts_20260710` | 作品・版・曲順・映像候補 | 公式MUSICで全作品と曲順、公式VIDEOで映像実態、Bandcampで初期2作、WORKSで範囲外候補を確認 | 公式サイト／Bandcamp／レーベル／現物資料 | `completed` |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_stuts_20260710` | primary 50候補 | 本人・共同名義作品 | 公式MUSIC／Bandcampで確認。媒体違い6組を作品へ統合し、未発売LP 1件を候補化 | 44作品／49版 | `adopted` | release-index／edition-index |
| `gpt_stuts_20260710` | external_work 43候補 | 他者作品等のSTUTS関与 | 公式WORKSに由来。本人名義の発表単位ではない | 作品数外 | `out_of_scope` | works-candidates |
| `gpt_stuts_20260710` | STUTS on the WAVE [LP] | 2026-08-10 LP | 発売予定告知のみ | 版候補 | `unresolved` | edition-index／unresolved |

## 新確定ゲート再照合（2026-07-19）

| 入力範囲 | 正本との照合 | 採否 |
|---|---|---|
| 本人・共同名義と媒体差 | 公式MUSIC・Bandcampで44作品・49版・165曲を再照合し、媒体違いを版へ分離。 | 確認済み主張を採用 |
| external_work候補 | 本人名義の発表単位でないため`works-candidates`へ分離。 | `out_of_scope` |
| 2026年予定LP | 発売予定だけを確認し、版候補として発売後の確認を残す。 | `unresolved` |
| 公式映像・画像 | 公式VIDEOから採用31件、公式掲載元から画像44参照を独立に確認。 | 入力外として追加調査 |

## 未解決事項

1. 公式WORKSの全件を音源単位で再精査するかは、本人名義作品とは別の調査単位として検討する。
