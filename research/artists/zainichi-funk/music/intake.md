# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `zf-gpt-20260709` | `fromGPT/packages/zainichi_funk_release_catalog_partial.zip` | `fromGPT/extracted/zainichi_funk_release_catalog/zainichi_funk_release_catalog/` | 展開済み | 2026-07-12 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `zf-gpt-20260709` | 40リリース候補、200 track instance、144 work候補 | 本人名義、共同名義、コンピ参加、映像、購入特典、提供曲候補 | 作品単位の出典ID | verified/partial/candidate | 検証前の入力。個人ワーク網羅ではない。 |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `zf-gpt-20260709` | 40候補 | 作品・版・特典が同列 | 公式DISCOGRAPHY、公式VIDEO、P-VINE、コロムビア、カクバリズムを照合 | 37作品＋3版 | `adopted` | `release-index.md`、`edition-index.md` |
| `zf-gpt-20260709` | rel_026 | 『在日ファンク』LP再発 | 初出盤と別媒体の再発 | 版 | `merged_as_edition` | `edition_026` |
| `zf-gpt-20260709` | rel_039/040 | 購入特典CD | 本体作品とは別の特典仕様 | 版 | `merged_as_edition` | `edition_039`、`edition_040` |

## 未解決事項

1. 初期自主制作盤、購入特典の曲目、メンバー個人ワークの網羅。

## 新確定ゲート再照合（2026-07-19）

- 原本の40リリース候補・200収録行・144音楽work候補（映像work 41件は別計上）を再確認した。正本では37作品と40版に分離し、103確認済み曲と未照合候補を区別する。
- 公式VIDEO全4ページの通常YouTube映像12件は個別楽曲・映像調査へ接続済み。LIVE／OTHERSの映像は除外理由を`video-index.md`に残す。
- 初期自主盤、特典CDの曲目、個人ワーク、現物依存クレジットは推測で採用せず、`unresolved.md`に探索先と不足資料を記録する。
