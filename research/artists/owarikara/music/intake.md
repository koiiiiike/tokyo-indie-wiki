# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `owarikara-gpt-20260709` | `fromGPT/packages/owarikara_release_catalog_partial.zip` | `fromGPT/extracted/owarikara_release_catalog_partial/owarikara_release_catalog/` | 原本保持 | 2026-07-12 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `owarikara-gpt-20260709` | artist、25 release候補、128 track instance、69 work候補、notes、sources | 2008〜2019年、本人作・会場盤・特典・コンピ参加 | release/track単位 | `high`等 | 入力の確認状態・信頼度は引き継がない。OTOTOYの一部URLは現在別作品を返すため、単独根拠にしない。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `owarikara-gpt-20260709` | 自主デモ、会場盤、特典、映像、コンピ参加 | 実在、初出日、作品/版の区分、曲順、映像、ジャケット | 公式・レーベル・流通・同時代記事・YouTube | `ongoing` |

## 正本との差分・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `owarikara-gpt-20260709` | 2008/2009 DEMO CD | 3作 | 既存SMA資料・OTOTOY記事で1st/3rdを確認、2ndは題名・曲順未確認 | 候補を個別記録 | `unresolved` | `releases/2008-demo-1st.md` 等 |
| `owarikara-gpt-20260709` | アルバム・シングル等 | 主要15作 | 旧調査、徳間、Skream!、音楽ナタリー、流通資料を再照合 | 作品索引へ採用 | `adopted` | S001〜S012 |
| `owarikara-gpt-20260709` | OTOTOY配信抜粋 | 2009 DEMO別リリース | 物理盤の一部配信であり、別作品ではない | 版索引へ分離 | `merged_as_edition` | E002 |
| `owarikara-gpt-20260709` | 店舗特典EP・ライブCD、2013ライブ盤 | 実在/曲順の候補 | 一次資料を確認できず | 索引外候補 | `unresolved` | `unresolved.md` |

## 未解決事項

1. 初期デモ2ndを含む物理仕様と曲順、店舗特典、ライブDVDの現物確認。

## 新確定ゲート再照合（2026-07-19）

- 原本の25 release候補・128収録行・69 work候補を再計数し、確認済み19作品と候補2作品、5版、68確認済み曲の対応を確認した。
- 公式チャンネル全公開動画の探索で採用した独立楽曲映像6件は、`video-index.md`、`songs/`、`videos/`の個別調査へ接続済み。ライブ・トレーラー・SPOTは除外記録を保持する。
- 初期デモ、特典、ライブDVD、候補コンピは推測で採用せず、`unresolved.md`に探索先と不足資料を残す。
