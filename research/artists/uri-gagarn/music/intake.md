# uri gagarn 調査入力照合

- 最終更新日：2026-07-19

この対象にはChatGPT等の外部調査パッケージを使用していない。以下は移行元の旧索引および記事作成時の追加調査であり、正本へ取り込む際は各々の記載を独立した出典で照合した。

## 利用した入力

| 入力ID | 原本 | 参照先 | 入力種別 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `legacy_discography` | 旧作品索引 | `../discography.md` | 移行元資料 | 2026-07-08 | `completed` |
| `article_supplement` | 記事作成時の作品一覧追加調査 | `../article-discography-supplement.md` | 既存調査記録 | 2026-07-08 | `completed` |

## 範囲と留意点

| 入力ID | 含まれるデータ | 対象範囲 | 出典の粒度 | 留意点 |
|---|---|---|---|---|
| `legacy_discography` | 主要作品の作品名・年・形態、旧出典ID | 2025年までの主要作品 | 一部は旧MULE採録・媒体記事 | 本文が「網羅しない」と明記。初期EPは候補であり、旧記載だけで確認済みにしない。 |
| `article_supplement` | 2022年以後の3作品とBandcamp確認結果 | `no.2 oracle`、2024年スプリット、`Timed` | 公式Bandcamp URL単位 | 作品一覧を確定する補助記録で、曲順・クレジットは別途確認する。 |

## 正本との差分・採否

| 入力ID | 対象 | 入力の主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `legacy_discography` | 初期自主EP | 2003年頃の自主音源候補 | Bandcamp再発版の2曲に由来表記を確認。正式題名・媒体・全曲目は未確認。 | `uri_ep` | `unresolved` | 候補のまま`release-index.md`、`releases/uri-gagarn-ep.md`、`unresolved.md` 1に記録。 |
| `legacy_discography` | 2004年作、`no.1 oracle`、`ep2`、2013–2019年作品 | 実在・概略年次 | 公式特設、公式Bandcamp、当時の媒体、旧MULE採録を照合。旧MULEは再取得不能のため曲順・現物クレジットの根拠には使用しない。 | 12確認済み作品の該当行 | `adopted` | `sources.md`の`source_uri_001`〜`source_uri_019`と各作品調査へ分解して記録。 |
| `article_supplement` | `no.2 oracle` | 2022-01-21、デジタル／カセット | 公式Bandcampで発売日・曲順・版導線を確認。 | `no_2_oracle` | `adopted` | `sources.md`公式Bandcamp、作品・版・楽曲・画像索引。 |
| `article_supplement` | Climb The Mind x uri gagarn | 2024-02-23、スプリット・カセット | 公式Bandcampと販売資料を照合。uri gagarn側3曲・クレジットを確認。 | `climb_the_mind_uri_gagarn` | `adopted` | `sources.md`のBandcamp、`source_uri_014`・`source_uri_015`、個別作品調査。 |
| `article_supplement` | `Timed` | 2025-03-02、CD・配信 | 公式BandcampとOTOTOYを照合。曲順、再録・カバー、CD品番を確認。 | `timed` | `adopted` | `sources.md`の`source_uri_012`・`source_uri_013`、個別作品調査。 |

## 未解決事項

初期自主EPと旧MULE由来の初期作品は、入力資料だけで詳細を確定しない。必要な探索先と不足資料は`unresolved.md` 1–3に記録する。
