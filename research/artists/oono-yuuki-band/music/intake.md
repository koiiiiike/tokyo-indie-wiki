# 外部調査入力の照合

- 最終更新日：2026-07-19

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `intake_oono_001` | `fromGPT/packages/oono_yuuki_band_release_research_package.zip` | `fromGPT/extracted/oono_yuuki_band_release_research_package/` | 原本を保存、展開コピーを参照 | 2026-07-11 | `partially_adopted` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `intake_oono_001` | release 16件、track instance 106件、work 97件、出典台帳 | 前身・バンド・ソロ周辺を混在 | 作品ページ単位中心 | `high`等 | 入力内のverified/confidenceは引き継がず、公式・流通資料で再確認した。 |

## 正本との差分・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `intake_oono_001` | LEONIDS | 2009-01-01 / `bijin104` / 10曲 | Bandcampで曲順・クレジットを確認 | 採用 | adopted | `src_001`、`releases/leonids.md` |
| `intake_oono_001` | 2009.2.28 Leonids Release Party | 前身バンドのライブ・アーカイブ | Bandcampで配信日・曲順・クレジットを確認 | 採用 | adopted | `src_004`、個別作品 |
| `intake_oono_001` | Live at Nanahari | 2020年のバンド名義ライブ | Bandcampで配信日・編成を確認 | 採用 | adopted | `src_009`、個別作品 |
| `intake_oono_001` | LP 2件 | 独立releaseとして列挙 | CD／配信アルバムのLP版と確認 | 版へ分離 | merged_as_edition | `edition-index.md` |
| `intake_oono_001` | fin,fur and feather / early works | 前史ソロ作 | バンドとの直接関係を確認できない | 索引外 | out_of_scope | `release-index.md` |
| `intake_oono_001` | 夜と火 / 遠雷｜よあけ | solo related | バンド作品として扱う根拠を確認できない | 索引外 | out_of_scope | `release-index.md` |

## 未解決事項

1. パッケージが候補に挙げたリミックス、演劇・映画音楽のうち、バンド名義の音源化作品は確認できなかった。
