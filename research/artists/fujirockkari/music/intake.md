# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_fujirock_20260709` | `fromGPT/packages/fujirock_kakkokari_release_catalog_partial.zip` | `fromGPT/extracted/fujirock_kakkokari_release_catalog_partial/fujirock_kakkokari_release_catalog/` | 原本保持・展開済み | 2026-07-12 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_fujirock_20260709` | release 19候補、track instance 137件、work 44件、出典一覧 | 2010〜2016年の本人名義、V.A.参加、候補再発・特典 | 出典ID単位、一部はサイト上位URL | `verified`等あり | パッケージの検証状態を継承しない。公式DISCを再確認し、パッケージ外の映像・画像も探索する。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `gpt_fujirock_20260709` | DVD vol.02曲目、特典CD-R、再発候補、MV URL | 公式DISCの全曲順・品番・画像、公式告知の映像実態、V.A.参加の実在 | 公式Blogger、レーベル、流通、公式YouTube／告知 | `reviewed` |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_fujirock_20260709` | 主要16作 | 2010〜2016年の作品候補 | 公式DISCで本人名義14作とV.A.参加2作を照合 | 16作品 | `adopted` | `release-index.md`、各`releases/` |
| `gpt_fujirock_20260709` | 『ニューユタカ』LP | CDとは別release | 曲目同一の別媒体を公式DISCで確認 | 2013 CDの版 | `merged_as_edition` | `edition-index.md` |
| `gpt_fujirock_20260709` | `LIVE AT えるえふる` | 『超ライブ』購入特典CD-R候補 | 一次資料未確認 | 候補 | `unresolved` | `unresolved.md` |
| `gpt_fujirock_20260709` | 『コワレル』2013年再発 | ジャケット新装候補 | 公式DISCに版差記載なし | 候補 | `unresolved` | `unresolved.md` |

## 未解決事項

1. パッケージにあったDVD vol.02の曲順未確認を、公式DISCの内容記述と現物資料で補う。
2. 公式DISCがDVDに収録と記すMV6件の、単独YouTube公開URLと公開状況を確認する。

## 新確定ゲート再照合（2026-07-19）

- 原本の19 release候補・137収録行・44 workを再計数し、確認済み16作品・19版・44曲の正本対応を確認した。
- 公式DISCのMV候補6件のうち、公式告知でYouTube公開と独立制作を確認できる2件を採用し、残る4件はURL未確認として保留した。
- 特典CD-R、再発候補、DVD vol.02の詳細、現物依存クレジットは推測で採用せず、`unresolved.md`に探索先と不足資料を残す。
