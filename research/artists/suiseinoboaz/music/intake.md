# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| gpt_snb_20260711 | `suiseinoboaz_release_research_package.zip` | `fromGPT/extracted/suiseinoboaz_release_research_package/` | extracted | 2026-07-11 | incorporated |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| gpt_snb_20260711 | 17 release records、143 track instances、63 works | 2010〜2025年の主な本人名義作品・DVD・7inch | 多くが公式DISCOGRAPHY／旧WORKSへの集約URL | `verified`等 | 初期CD-R、配信先行曲3件、幽憬、公式掲載コンピ4件が範囲外。LPを作品レコードとして重複計上 |

## 正本との差分・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| gpt_snb_20260711 | 17 release records | 主なアルバム、DVD、7inch、LP、2025年シングル | 公式DISCOGRAPHY／旧WORKSで曲順・品番を照合 | 20確認済み作品、LP2件は版へ分離 | adopted / merged_as_edition | snb_music_001、002、003 |
| gpt_snb_20260711 | 3020 LP / GHOST LP | 別リリース | 同日発売のLP仕様 | 作品数へ含めない | merged_as_edition | snb_music_002、006 |
| gpt_snb_20260711 | 3020、THE RIDER、群青 | パッケージでは先行配信単位を欠く | 公式告知・配信記事で別の初出として確認 | 作品として追加 | adopted | snb_music_005、007、008 |
| gpt_snb_20260711 | V.A.・サントラ | 幽憬と公式掲載コンピ4作を欠く | 幽憬は発売・実在を確認、コンピ3件は詳細未確定 | 幽憬を追加、コンピは候補 | adopted / unresolved | snb_music_002、009 |
| gpt_snb_20260711 | works 63件 | 表記揺れを別workとして含む | 公式曲順から62基準曲に統合 | `song-index.md` | merged | snb_music_001、002 |

## 新確定ゲート再照合（2026-07-19）

| 入力の区分 | 入力件数 | 正本との対応 | 採否・差分 |
|---|---:|---|---|
| release records | 17 | 20確認済み作品とLP2版 | 17件を公式資料で照合。LP2件は親作品の版に統合し、入力外の先行配信・7インチ・幽憬サントラ・TOKYO NEW WAVE 2010を追加して20作品とした。 |
| track instances | 143 | `song-index.md`の62基準曲と版・再収録 | 延べ収録として扱い、基準曲数へ重複計上しない。 |
| works | 63 | `song-index.md`の62基準曲 | 表記揺れを統合して62曲とし、入力外の曲名を推測で補っていない。 |

入力の`verified`等は正本へ継承せず、作品・版・曲・映像の確認状態は公式資料と個別記録で管理する。

## 未解決事項

1. 初期自主制作CD-R二作の詳細。
2. 公式掲載コンピ3作の発売日・収録曲・版。
