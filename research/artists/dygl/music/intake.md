# 外部調査入力の照合：DYGL

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `fromgpt-dygl-2026-07-09` | `fromGPT/packages/dygl_release_research_package.zip` | `fromGPT/extracted/dygl_release_research_package/` | received | 2026-07-11 | assessed |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `fromgpt-dygl-2026-07-09` | `artist.json`、`releases.json`、`track_instances.json`、`works.json`、概要・探索ログ | アーティスト名義作品に加え、参加コンピ、会場限定、ライブ盤、再発を含む36リリース | release・track instance単位 | `high`／`medium`等 | 作品と版が同一レコードにまとめられる場合がある。2026-07-18に公式・流通資料で正本との照合を完了。 |

## 正本との差分と採否

| 入力ID | 対象 | 入力の主張 | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|
| `fromgpt-dygl-2026-07-09` | 2014年「Let’s Get Into Your Car」 | Bandcamp配信作品 | `release-index.md`へ登録済み | accepted | 公式Bandcampで2014-09-22のsingleと曲順を確認（`source_music_dygl_007`）。 |
| `fromgpt-dygl-2026-07-09` | 参加コンピ2作 | 2015年・2017年のV.A.参加 | `release-index.md`へ登録済み | accepted | レーベルBandcampと流通カタログで実在・収録曲を確認（`source_music_dygl_008,009`）。 |
| `fromgpt-dygl-2026-07-09` | 「Don’t You Wanna Dance In This Heaven?」 | 2019年先行配信シングル | `release-index.md`へ登録済み | accepted | 公式告知で2019-06-21の1曲入り配信singleを確認（`source_music_dygl_010`）。 |
| `fromgpt-dygl-2026-07-09` | 「Half of Me」 | 2021年先行配信シングル | `release-index.md`・`song-index.md`へ登録済み | accepted | 公式告知で2021-06-02の先行配信を確認（`source_music_dygl_011`）。 |
| `fromgpt-dygl-2026-07-09` | 「Overly / Oxidize」 | 2023年会場限定カセット／Bandcamp配信 | `release-index.md`へ登録済み | accepted | 公式Bandcampで2曲入り配信を確認。カセット物理仕様は未確認として残す（`source_music_dygl_012`）。 |
| `fromgpt-dygl-2026-07-09` | 「Live at Shibuya WWWX 2024 12 04」 | 2025年Bandcampライブアルバム | `release-index.md`へ登録済み | accepted | 公式告知で作品性、20曲、ミックス、アートワークを確認（`source_music_dygl_013`）。 |
| `fromgpt-dygl-2026-07-09` | 「Big Dream」「This Minute」「Who’s in My House?」 | 2025年先行配信シングル3作 | `release-index.md`・`song-index.md`へ登録済み | accepted | 配信カタログと公式アルバム告知で単独初出日・再収録を確認（`source_music_dygl_002,014`）。 |
| `fromgpt-dygl-2026-07-09` | 『Who’s In The House?』 | 2026年海外再発版 | `edition-index.md`へ登録済み | accepted | 日本初出盤と同内容の海外版として版・仕様索引へ分離。物理仕様は未確認として残す。 |
| `fromgpt-dygl-2026-07-09` | 「Drag」 | 未収録 | 現行では2024年シングル | unresolved | 入力の網羅性に欠落があるため、入力の件数を正本件数に利用しない。 |

## 未解決事項

1. 会場限定カセットと2026年海外再発の物理仕様、初期配信作品の詳細クレジットは、現物またはレーベル資料で補完する。
