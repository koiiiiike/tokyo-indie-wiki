# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `otogivanashi_release_catalog_partial` | `fromGPT/packages/otogivanashi_release_catalog_partial.zip` | 原本内の `otogivanashi_release_catalog/`（作業時に一時展開して読取） | received | 2026-07-12 | incorporated |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `otogivanashi_release_catalog_partial` | 58 release、353 track instance、164 work、summary、notes、sources | 本人名義、V.A.参加、スプリット、版候補、映像候補 | 各release/trackにURLあり | `verification_status`/`confidence` | 信頼度を継承しない。URL本文と主張の対応を別途確認する。 |

## 追加調査の計画と結果

| 対象 | パッケージ候補 | 追加調査の結果 | 採否 |
|---|---|---|---|
| 58 release候補 | 本人作・参加作・版・ライブ・DVDが混在 | 公式Music、felicity、P-VINE、ROSE、旧索引で44作品を作品単位として整理 | adopted |
| 版・再発候補 | REALIZE、BESIDE、US、HELL等 | 12件を`edition-index.md`へ分離。REALIZE CDのインスト9曲追加は公式Music本文で確認 | merged_as_edition |
| 初期ライブ盤等 | 京都ウーララ、千葉LOOK、磔磔 | 一次資料で独立作品として未確認 | unresolved |
| DVD・Disney再編集候補 | Boys don’t cry/Kids、青春 DVD、Disney Rocks Complete | 媒体・内容または既存作との関係を確認できない | unresolved |
| 353曲行／164 work | 曲順、初出、版表記の候補 | 個別作品ファイルと`song-index.md`に保存。公式作品ページまたは公式告知から採用映像を確認できた29曲は`confirmed`へ接続し、残りは`candidate`として保持 | partially_adopted |

`works.json`の164件は外部入力の正規化前の曲名レコードである。`フラワー`／`FLOWER`、`Blue Blue`／`BLUE BLUE`、`Boys Don't Cry`／`Boys don’t cry`、`I♡PIG`／`I ♡ PIG`は正本上の表記差として対応づけた。再レビューで漏れていた`オープニング`と`KAMINOGEのテーマ`を候補として索引へ追加し、公式映像で確認したが外部入力に無い`STAR SHIP`は初出未確認の確認済み楽曲として別に記録した。

## 正本との差分

- パッケージはCD/LP/配信を独立releaseとして数えるため、作品・版をそのまま転記しなかった。
- 現行P-VINEページでBESIDE CD+DVDは2021-01-27と確認でき、旧資料とパッケージの2021-01-20表記を採用しない。
- 公式Music一覧はハローグッバイ EP.を2018年表示するが、旧調査・流通資料の2008-03-05を作品索引の初出日として保持する。

## 未解決事項

1. 各曲順候補の原典本文・現物照合。
2. 初期CD-R、限定ライブ盤、DVD候補の書誌。
3. 作品別のクレジット、版差、画像権利。
