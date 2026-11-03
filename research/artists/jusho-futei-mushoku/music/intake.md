# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_jusho_20260709` | `fromGPT/packages/jusho_futei_mushoku_release_research_package.zip` | `fromGPT/extracted/jusho_futei_mushoku_release_research_package/jusho_futei_mushoku_release_research/` | 原本保持・展開済み | 2026-07-12 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_jusho_20260709` | release 13候補、track instance 56件、work 45件、出典・探索ログ | 2007年頃〜2014年の本人・参加候補 | URL単位 | `verified`等あり | 入力の検証状態は継承しない。各主張を独立資料で照合した。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `gpt_jusho_20260709` | 13候補、版差、56収録行、MV候補 | パッケージ外の参加作、発売日・品番、全曲順、クレジット、公式MV、画像 | OTOTOY／レーベル／流通／報道／YouTube告知 | `completed` |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_jusho_20260709` | 本人名義11候補 | アルバム、配信、CD、7inch | OTOTOY、Apple Music、ナタリー、流通で題名・日付・曲順を再照合 | 本人名義10作 | `adopted` | `release-index.md`、各作品ファイル |
| `gpt_jusho_20260709` | 参加2候補 | 川本真琴作品、JACCSコンピ | JACCSは曲名まで確認。川本真琴作品は参加曲を旧資料で確認済みだが現物照合は未了 | 参加作2作 | `adopted` | `releases/`、`unresolved.md` |
| `gpt_jusho_20260709` | ひまらや | 初期デモCD-R | TOWER記事・中古市場候補のみ。発売情報と曲順未確定 | 索引外候補 | `unresolved` | `release-index.md`、`releases/himaraya.md` |
| `gpt_jusho_20260709` | JAKAJAAAAAN!!!!! CD+DVDと紙ジャケット盤 | 同一タイトルの媒体差 | DCRC-0069/0070とDCRC-0071を確認。DVD内容・CD曲順の差は未確認 | 2版 | `merged_as_edition` | `edition-index.md` |
| `gpt_jusho_20260709` | IN DA GOLD,発売日 | 2014-05-02 | 品番・曲順は確認。2014-06-06という別日候補は独立確認できず | 2014-05-02（partial） | `adopted` | `releases/in-da-gold.md` |

## 未解決事項

1. 初期CD-R『ひまらや』の実在を現物・当時告知で確認する。
2. 『フェアリーチューンズ♥』での参加曲・担当範囲を現物クレジットで確認する。
3. JAKAJAAAAAN!!!!!初回CD+DVDのDVD内容、CD曲順、再発盤との差を確認する。
4. MV3本の公式YouTube直URL、公開状態、制作者を確認する。

## 再レビュー時の照合（2026-07-19）

確認済み12作品・14版・45楽曲・採用映像3件・画像掲載元12件との対応を再照合した。入力の13候補は、本人名義10作と参加2作を正本へ採用し、『ひまらや』1件を候補として個別記録・件数外に留める現行判断と一致する。追加で採否変更を要する未処理項目はない。
