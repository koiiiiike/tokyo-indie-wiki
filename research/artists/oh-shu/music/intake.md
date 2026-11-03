# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_ohshu_20260710` | `fromGPT/packages/oh_shu_release_research_package.zip` | `fromGPT/extracted/oh_shu_release_research_package/oh_shu_release_research/` | received | 2026-07-11 | reconciled |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_ohshu_20260710` | 27候補、305収録記録、231楽曲候補、出典カタログ | ソロ、共同名義、劇伴、候補コンピ | 作品ごと | confidence / verification_status | これらの表記は確認状態として継承しない |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_ohshu_20260710` | 27候補 | 作品・版・共同作・劇伴を混在 | 公式Releaseとfelicity等を再照合 | 確認済み22作品、LP2版 | adopted / merged_as_edition | [release-index](release-index.md) |
| `gpt_ohshu_20260710` | CLEAR CUT 200三作 | 関連作品として候補 | 王舟の収録曲を確認できない | 除外候補 | unresolved | [release-index](release-index.md) |
| `gpt_ohshu_20260710` | Pulchra Ondo | 日付に資料差 | 公式2020-03-27と流通2020-06-17の不一致を保存 | 日付は不一致として保留 | unresolved | [unresolved](unresolved.md) |

