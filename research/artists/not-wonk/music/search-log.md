# NOT WONK：作品・楽曲調査検索記録

- 対象ID：`artist_0013`
- 調査日：2026-07-09、2026-07-19

| 導線・サイト | 検索語・ページ | 結果 | 次の判断 |
|---|---|---|---|
| 既存資料 | `research/artists/not-wonk/discography.md`、`article-discography-supplement.md` | 主要作品と記事作成時補足作品を把握 | 新索引の移行元にした |
| NOT WONK公式 | `https://notwonk.jimdofree.com/discography/` | デモ3作、生き埋めVA、カセット、参加盤、7インチ、TOWER限定盤、2019/2021年アルバムまでを確認 | 公式discography上の作品単位を採用 |
| NOT WONK公式旧告知 | `https://notwonk.jimdofree.com/` | カセット発売日、While We’re Dead情報、1st品番、COUNT/ELATION 7inch、Down the Valley、2022年Blu-ray/10inch、PNEUMATIC TOUR等を確認 | 版・画像・未確認事項へ反映 |
| KiliKiliVilla OFFICIAL STORE | `This Ordinary` | 発売日、品番`KKV-029`、CD/LP+DL CODE表示、12曲を確認 | 個別作品と版索引へ反映 |
| KiliKiliVilla OFFICIAL STORE | `Penfield` | 発売日、品番`KKV-055D`、CD+DVD、CD4曲、DVD曲順を確認 | 個別作品へ反映 |
| TuneCore Japan | NOT WONKアーティストページ | 初期配信アルバム/シングル、ビデオリリース4件、参加作品を確認 | 映像はYouTube URL未確認のため保留 |
| iTunes Search API | `NOT WONK`、JP、album | 配信作品14件を取得。無関係なBTS等を除外 | collectionIdをLookupへ使用 |
| iTunes Lookup API | collectionId一覧 | 2015〜2026年の主要配信曲順、画像URL、配信コード相当、著作権表記を確認 | 曲順と画像索引へ反映 |
| FRIENDSHIP. | NOT WONKアーティストページ、各リリースページ | 2021年以降の配信リリース、`Bout Foreverness`、`Some of You`、`Asshole`、`Grape`の曲順・発売日を確認 | iTunesで拾えない作品の正本出典にした |
| Bandcamp | NOT WONK Music | `Grape`、`Changed`、`DIMEN Unplugged in Tokyo`掲載と画像を確認 | Bandcamp版として版索引へ反映 |
| OTOTOY | 2025年`Bout Foreverness`インタビュー | 5thアルバム、藤井脱退後ほとんど2人で制作、制作背景を確認 | クレジット索引と個別作品へ反映 |
| Skream! | `Asshole (Unplugged Mix)`ニュース | 配信シングルとSUPERCHUNKとのスプリット7インチ発売を確認 | 作品索引へ反映 |
| YouTube/検索 | `NOT WONK Official Video`、曲名+YouTube等 | 通常YouTube上の採用可能な公式MV/PV URLは確認できず | TuneCoreビデオリリースを候補として保留 |

## 見つからなかったこと

- 初期デモ3作の曲名、曲順、現物画像。
- `生き埋めVA`と2014年カセットの全曲順。
- 2015〜2017年の7インチ、TOWER限定盤の現物詳細。
- 通常YouTube上で採用できる公式MV/PV/リリックビデオの直接URL。
- 主要アルバムの現物ブックレット由来の録音、ミックス、マスタリング、アートワーククレジット。

## 備考

- 2026-07-09の作業中、追加の`curl`取得は使用量制限で一部停止したため、以後は既に取得済みのBandcamp/iTunesデータとWeb検索結果、公式ページ本文をもとに記録した。
- iTunes APIは`Bout Foreverness`、`Some of You`、`Asshole (Unplugged Mix)`を十分に拾えなかったため、FRIENDSHIP.を優先した。
- 2026-07-13レビュー：索引、個別ファイル、曲数、映像索引、画像索引を再照合。初期8作品の曲名・曲順と、公式サイト動画導線／TuneCore候補4件を起点にした通常YouTubeの全曲探索は未完と判定し、具体的な再探索範囲を`unresolved.md`へ追加した。
- 2026-07-13再調査：Apple MusicのNOT WONKページと公式YouTube「MUSIC VIDEOS」プレイリストを照合。公式YouTubeで8件の通常楽曲映像を確認し、各URL・個別楽曲／映像調査ファイルへ反映した。Apple Music掲載の`Down the Valley`はYouTube URL未確認のまま保留とした。
- 2026-07-13再調査：音楽ナタリーの記事から`DisOrdinary`、`Going Back To Our Ordinary`の曲順を確認。THISTIME商品ページから2014年カセットの曲順・規格品番、メルカリの現物写真・出品説明から`生き埋めVA`の参加曲を確認した。後者は出品資料であり、現物またはレーベル資料での再確認を残す。
- 2026-07-13再調査：公式discography、一般Web検索、Discogs／中古流通を対象に、初期CD-R3作とTHE FULL TEENZとのスプリット7インチの曲順を探索した。公式discographyは作品の存在・年月だけを示し、利用可能な流通・中古資料では曲順を確認できなかった。
- 2026-07-19 URL探索の終了判定：`Down the Valley`について、Apple Music、公式YouTube「MUSIC VIDEOS」プレイリスト、公式サイト、TuneCore、一般Web検索の5経路を再照合した。通常の公式YouTube直接URLと投稿元を確認できなかったため、ユーザー指定の探索上限により本作業での追加探索を停止する。Apple Music上の映像掲載だけでは直接URLを推測しない。
- 2026-07-19確定ゲート再レビュー：保存済み外部パッケージの作品・版・トラック実例を`intake.md`で照合した。入力側の作品／版混在件数を正本の作品数へ流用せず、公式discography、KiliKiliVilla、FRIENDSHIP.、TuneCore、Bandcamp、iTunes APIで確認済みの32作品・38版・66曲を正本とした。初期4作品の曲名不明候補は現物・当時資料の探索課題として維持した。
