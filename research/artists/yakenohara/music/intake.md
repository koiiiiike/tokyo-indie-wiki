# 外部調査入力の照合

| 入力ID | 原本 | 展開先 | 照合開始日 | 状態 |
|---|---|---|---|---|
| gpt_yakenohara_20260710 | fromGPT/packages/yakenohara_release_catalog_partial.zip | fromGPT/extracted/yakenohara_release_catalog_partial/ | 2026-07-12 | reviewed |

入力はrelease 25行、track instance 92行、work 71行からなる。入力中のverified等は正本へ継承しない。

| 対象 | パッケージの主張 | 追加調査の結果 | 採否 | 対応先 |
|---|---|---|---|---|
| Rollin Rollin | CDと12インチ2種を別行 | felicity公式で各版を確認 | merged_as_edition | release/edition index |
| ヤングリーフ EP | 7インチと配信を別行 | 同題異版として整理 | merged_as_edition | releases/young-leaf-ep.md |
| SUNNY NEW LIFE | CD中心 | 公式でLPも確認 | adopted | edition-index.md |
| Record Players | 入力外 | 既存補足のRSD Japan資料で確認 | adopted | releases/record-players.md |
| 旧discography.mdのPUBLIC/IMAGE.SOUNDS、BISHINTAI、TARO NOHARA 2作、TRANSONIC COMPACT DISC 02 | 現行正本に未収載 | レーベル／流通資料で名義・発売日・対象曲を再確認 | adopted | release-index.md、各個別調査 |
| ROSEコンピ・番組音楽・ドラマCD | 書誌不詳候補 | 作品・曲を特定できない | unresolved | unresolved.md |

## 新確定ゲート再照合（2026-07-19）

- 原本の25 release、92 track instance、71 workを再計数した。作品・版の重複は`release-index.md`と`edition-index.md`で分離し、確認済み24作品・27版・103曲へ対応づけた。
- 入力外の`Record Players`、旧索引で検出したPUBLIC/IMAGE.SOUNDS、BISHINTAI、TARO NOHARA 2作、TRANSONIC参加作は、S17、S20〜S24で確認して採用した。
- 書誌または参加範囲を確認できないROSEコンピ、番組音楽、ドラマCD、ミックスCD群は、作品数へ推測で加えず、`unresolved.md`に探索先と不足資料を残した。
