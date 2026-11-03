# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_tnb_release_20260709` | `fromGPT/packages/natsuyasumi_band_release_research_package.zip` | `fromGPT/extracted/natsuyasumi_band_release_research_package/natsuyasumi_band_release_research/` | `received` | 2026-07-11 | `reviewed` |
| `legacy_tnb_0029` | `research/legacy/initial-llm/result_artist_0029.json` | 同ファイル | `received` | 2026-07-11 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_tnb_release_20260709` | 26 release候補、132 track instance、84 work、source catalog | 本体名義・共同名義・参加コンピ・映像 | release/trackごとに複数URL | `verified`等 | 版違いと作品を混在させている候補がある。信頼度を引き継がない。 |
| `legacy_tnb_0029` | 活動史・主要作品候補 | 主要作品中心 | 作品ごとに不均一 | 旧形式 | 正本へ直接転記しない。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `gpt_tnb_release_20260709` | 初期CD-R、共同名義、NHK作品、後期CD完全盤 | 作品の実在・曲順・版差・映像・画像 | 旧公式Discography、公式ブログ、SPEEDSTAR、流通 | `completed` |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_tnb_release_20260709` | `映像 [OTOTOY限定ボーナス版]` | 別release | 同日発売のボーナストラック付き配信仕様 | `映像`の版 | `merged_as_edition` | `edition-index.md` |
| `gpt_tnb_release_20260709` | `NEO PARK [digital]` / `[CD complete]` | 別release | 公式ブログに9曲配信版と13曲CD版を確認 | `NEO PARK`の版 | `merged_as_edition` | `edition-index.md` |
| `gpt_tnb_release_20260709` | `MY COLOR / ノスタルジア` | バンド関連作 | バンド名義作品・収録範囲を今回確認できず | 索引外候補 | `unresolved` | `unresolved.md` |
| `gpt_tnb_release_20260709` | そのほかの本体／共同名義候補 | 作品・曲順 | 旧公式Discographyと公式レーベル／ブログで再照合 | 23作品 | `adopted` | `release-index.md`、各作品ファイル |

## 未解決事項

1. GPT入力にある初期会場限定音源以外の追加候補は、独立資料で確認できていない。

## 新確定ゲート再照合（2026-07-19）

パッケージの26リリース候補を、作品数と版数を混同しないよう再計数した。旧形式の`legacy_tnb_0029`は候補起点としてのみ保持し、正本の事実は出典台帳にある公式・流通資料で確認した。

| 正本での扱い | 件数 | 入力対象 | 確認結果 |
|---|---:|---|---|
| 確認済み作品として採用 | 23 | なつやすみの誘惑、モノノケ大行進、TNB!、モナレコードのおいしいおんがく、めくらまし！、サマーゾンビー、いいな / DORAJERA、S.S.W、パラード、森のゆくえ、シャキーン！空はどこから、PHANTASIA、TOUR PHANTASIA、シャキーン！こころね、Quiet School、Santa is Happy！、蜃気楼、映像、犬吋ワンP、Terminal、NEO PARK、シャキーン！目覚めろ、風の谷のナウシカ / ビーチサイドファントム | `release-index.md`の23行と各個別調査で照合。 |
| 同一作品の版として統合 | 2 | 映像 [OTOTOY限定ボーナス版]、NEO PARK [CD complete] | `edition-index.md`へ分離し、作品数へ重複計上しない。NEO PARK [digital]は作品の初出版として採用済み。 |
| 索引外候補として保留 | 1 | MY COLOR / ノスタルジア | バンド名義の作品・収録範囲を独立して確認できないため、`unresolved.md`に探索先を残す。 |

合計26件。未確認候補の曲名・日付・制作範囲を正本へ推測で追加していない。
