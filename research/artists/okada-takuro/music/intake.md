# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `okada_takuro_release_catalog_partial` | `fromGPT/packages/okada_takuro_release_catalog_partial.zip` | `fromGPT/extracted/okada_takuro_release_catalog_partial/okada_takuro_release_catalog/` | received | 2026-07-12 | `incorporated` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| 同上 | releases 41件、track instances 176件、works 124件 | 本人名義、共同名義、参加、映画音楽候補 | 作品単位中心 | あり（引継がない） | 版を別releaseとして含み、未確認候補盤・未題曲も含む。 |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| 同上 | ノスタルジア、The Beach EP、Morning Sun、都市計画 | 再発・媒体差を別releaseとして計上 | 作品と版を分離 | 作品＋5版 | `merged_as_edition` | release-index / edition-index |
| 同上 | Bandcamp自主配信群 | Before〜Konoma | 本人名義ページを再確認 | 本人名義作品 | `adopted` | src-04〜06 |
| 同上 | 都市計画、Mujo、To Waters of Lethe | 共同名義 | 名義を併記、詳細不足はpartial | 共同名義作品 | `adopted` | src-01、src-08 |
| 同上 | OUT、Lonerism Blues | 初期・関連作品 | TURNの当事者往復書簡、ele-king・Otoikuで実在と岡田の関与を確認。詳細書誌・曲順は未確認 | 確認済み作品 | `adopted` | release-r040.md、release-r041.md、src-13〜14 |
| 同上 | 發展001／003 | 初期・関連作品 | 一次資料・現物・岡田の参加範囲が未確認 | 索引外候補 | `unresolved` | unresolved.md |
| 同上 | Kaiju No.8、ディアーディアー、PARKS | 参加／音楽担当 | 個人曲・独立音源未確定 | Kaiju No.8のみpartial | `unresolved` | unresolved.md |

## 新確定ゲート再照合（2026-07-19）

| 入力範囲 | 正本との照合 | 採否 |
|---|---|---|
| 本人名義・媒体差 | 32作品・12版・106曲を確認し、初回CD／CD／LP等を版として分離。 | 確認済み主張を採用 |
| 共同名義・リミックス・参加作 | 名義と役割を個別記録へ区分。個人曲・独立音源が未確定の候補は未確認事項へ分離。 | 採用／`unresolved`を個別判定 |
| OUT、Lonerism Blues | 当事者・媒体資料で実在と岡田の関与を確認し、詳細書誌・曲順は未確認として維持。 | `adopted`（詳細`partial`） |
| 公式映像・画像 | 公式MOVIE・告知から採用映像3件、掲載元から画像30参照を独立に確認。 | 入力外として追加調査 |
