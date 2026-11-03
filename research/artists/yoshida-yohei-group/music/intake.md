# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt-yyg-20260711` | `fromGPT/packages/yoshida_yohei_group_release_research_package.zip` | ZIP内の `releases.json`、`track_instances.json`、`works.json`、`summary.md`、`sources.md` を読み取り | `received` | 2026-07-11 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt-yyg-20260711` | 11 release records、60 track instances、49 works | 初期コンピ、CD-R、アルバム、2025年配信、LP・特典候補 | レコード単位 | `verified`等あり | 信頼度は継承しない。CD-R曲順、LP発売実績、特典実配布は未確認 |

## 正本との差分・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt-yyg-20260711` | Smart Citizen | 品番`PCD-24358` | P-VINE公式は`PCD-24352` | `PCD-24352` | `rejected` | [S2](sources.md#s2)、[edition-index](edition-index.md) |
| `gpt-yyg-20260711` | radio kitten Vol.2 | 2012-09-24、#6「ボーダーレス」 | OTOTOY掲載で確認 | 作品として採用 | `adopted` | [S1](sources.md#s1) |
| `gpt-yyg-20260711` | 霧のように | 5曲CD-R、SRR-015 | 流通資料により題名・品番・5曲表記を確認。曲順は未確定 | 作品として採用 | `adopted` | [S6](sources.md#s6) |
| `gpt-yyg-20260711` | 2018予約特典 | ライブ音源配布予定 | 告知のみ、実配布未確認 | 索引外候補 | `unresolved` | [S10](sources.md#s10) |
| `gpt-yyg-20260711` | 2025年LP | 11月29日LP | 販売開始予定の告知のみ | 版候補 | `unresolved` | [S9](sources.md#s9) |

## 新確定ゲート再照合（2026-07-19）

| 入力の区分 | 入力件数 | 正本との対応 | 採否・差分 |
|---|---:|---|---|
| release records | 11 | 作品9件、LP版候補1件、ツアー特典候補1件 | 9件を作品索引へ採用。LPは新品在庫により版として確認済みとしたが、発売実績・仕様は`partial`。ツアー特典は配布実体未確認のため索引外候補に維持。 |
| track instances | 60 | `song-index.md`の49基準曲とCD／配信／ハイレゾ等の重複収録 | 延べ収録として扱い、曲名の基準数49件へ重複計上しない。CD-Rの未判明4曲は名称・曲順未確認として索引外にした。 |
| works | 49 | `song-index.md`の49行 | 初出、再収録、映像探索欄を再照合。入力の品番誤記`PCD-24358`はP-VINE公式の`PCD-24352`へ訂正済み。 |

入力の確認状態を正本へ引き継がず、候補・版・特典を含む範囲は各索引と未解決事項で別に管理している。
