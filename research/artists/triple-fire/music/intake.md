# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| gpt_triple_fire_20260711 | [triple_fire_release_research_package.zip](../../../../fromGPT/packages/triple_fire_release_research_package.zip) | [展開先](../../../../fromGPT/extracted/triple_fire_release_research_package/) | received | 2026-07-11 | incorporated |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| gpt_triple_fire_20260711 | 20 release records、144 track instances、54 works、summary、sources | 本人作品、版、参加・共同名義候補 | レコード単位URL | verified等 | 確認状態を継承しない。曲順・初出・クレジットを出典ごとに再確認する。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| gpt_triple_fire_20260711 | 初期CD-R、配信EP、コンピ、再発、ライブ盤、映像候補 | 実在、作品／版の切分け、曲順、映像、画像、クレジット | 公式music、レーベル、流通、配信、YouTube | completed |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| gpt_triple_fire_20260711 | 主要5作 | アルバム5作 | 公式musicが5作を掲載 | 作品 | adopted | release-index.md |
| gpt_triple_fire_20260711 | FIRE／EXTRA／1st LP | 別媒体・再発を別release | 作品単位に統合し版索引へ分離 | 版 | merged_as_edition | edition-index.md |
| gpt_triple_fire_20260711 | Supernice | バンド関連作品 | 吉田靖直個人のfeat.で、バンド全体参加は確認できない | 関連参加作品 | adopted | バンド名義作品とは区別してrelease-index.mdへ記録 |
| gpt_triple_fire_20260711 | 初期CD-R・Headache sampler | 作品候補 | 公式music等で実在・一部曲順を確認、現物詳細未確認 | 作品 | adopted | releases/ |

## 新確定ゲート再照合（2026-07-19）

| 入力の区分 | 入力件数 | 正本との対応 | 採否・差分 |
|---|---:|---|---|
| release records | 20 | `release-index.md`の15作品 | 15の作品実体を採用。`FIRE`の初回盤・通常盤・LPは1作品・3版、`EXTRA`の配信・2CD・2LPは1作品・3版、エキサイティングフラッシュのCD／配信・LPは1作品・2版として統合した。したがって入力の重複5レコードを新しい作品数へは計上しない。 |
| track instances | 144 | `song-index.md`の54楽曲行と各作品ファイルの曲順 | 同一曲の再録・版差を含む延べ件数として扱い、新規の楽曲数には用いない。曲順・初出が現物依存の箇所は`unresolved.md`に保持した。 |
| works | 54 | `song-index.md`の54楽曲行 | 54行を再計数し、初出作品、バージョン欄、映像探索欄を正本の出典に従って照合した。 |

入力は候補・照合起点としてのみ用い、入力の`verified`等の状態を正本へ引き継いでいない。

## 未解決事項

1. パッケージのみが起点となった曲順・初出を、現物または個別の一次・流通資料で再確認する。
