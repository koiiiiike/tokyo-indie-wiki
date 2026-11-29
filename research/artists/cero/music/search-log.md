# cero 作品・楽曲調査 検索記録

- 記録日：2026-07-08、2026-07-09、2026-07-19

## 新確定ゲート再レビュー（2026-07-19）

- 保存済み外部調査パッケージと旧索引を候補起点として照合し、公式レーベル告知で2019-06-14の配信版4件を確認した。これらは既存12インチ／シングルの別媒体・別収録として版索引へ登録し、`Summer Soul OMSB Remix（inst）`を楽曲索引へ追加した。
- 公式KAKUBARHYTHMディスコグラフィーを再確認し、`Poly Life Multi Soul [12inch Analog]`の発売日を2019-06-05・品番KAKU-102へ、`POLY LIFE MULTI SOUL TOUR`の一般発売日を2019-01-23、DVD/Blu-ray併売と品番へ是正した。

## 公式ディスコグラフィー再監査

| 導線 | 得られたもの | 採用先 | 備考 |
|---|---|---|---|
| `https://cero-web.jp/category/discography/` | 公式ディスコグラフィー一覧、個別ページURL、ジャケットURL | `release-index.md`、`edition-index.md`、`image-index.md` | 2026-07-08に取得 |
| 公式個別ページ | 発売日、区分、曲順、format、画像 | 各作品ファイル | HTMLから抽出 |
| 旧`research/artists/cero/discography.md` | 旧主要作品13件、未確認事項 | `overview.md`、`unresolved.md` | 移行元として保存 |
| 公式サイトフッターYouTube導線 | `ワールドレコード`動画候補URL | `video-index.md` | 動画本文未確認 |
| `https://cero-web.jp/category/video/` | 公式VIDEO一覧、埋め込みYouTube ID、MUSIC VIDEO/LIVE表記 | `video-index.md`、`songs/`、`videos/` | 2026-07-09にHTML取得。`w-5S-fE-8sg`は「ロープウェー」と確認し、旧候補を訂正 |
| YouTube oEmbed | 動画タイトル、投稿チャンネル | `video-index.md`、`videos/` | KAKUBARHYTHM投稿6件、Munehiro Machida投稿1件、joellama2投稿1件を確認。公開日は未取得 |
| `https://kakubarhythm.com/discography?artist=cero` | カクバリズム側のcero絞り込みディスコグラフィー、最近作個別ページ | `release-index.md`、`edition-index.md`、`credits-index.md`、各作品ファイル | 2026-07-09に5ページを取得。HTML上のceroカテゴリ投稿27件を確認し、cero公式サイト側の30作品と照合 |
| カクバリズム個別ページ（`post/13689`、`post/13904`、`post/14611`、`post/12895`、`post/11145`、`post/11320`） | 2023年以降の規格品番、形態、曲順、制作クレジット | 各作品ファイル、`edition-index.md`、`credits-index.md` | `健忘者たち`、`Moving Still Life`、`踊るノアール`、`Live O Rec`、`e o`、`e o(Instrumental)`を反映 |
| cero official channel公開フィード | 2023年公開のOfficial Audio、ライブ映像、shorts | `video-index.md`、`credits-index.md`、`coverage.md` | 2026-07-09取得。Official Audioは`audio_video`、ライブ/shortsは`live_video`または告知として除外 |

## 抽出で追加確認した対象

- 2011-10-12 `武蔵野クルーズエキゾチカ / good life`
- 2015-12-16 `Summer Soul [12inch Analog]`
- 2016-02-24 `Obscures`
- 2016-12-07 `Outdoors`
- 2018-03-06 `WATERS [12inch Analog]`
- 2019-06-05 `Poly Life Multi Soul [12inch Analog]`
- 2019-01-23 `POLY LIFE MULTI SOUL TOUR -Live at Zepp DiverCity Tokyo-`
- 2020-02-05 `Fdf`
- 2021-08-06 `Nemesis`
- 2022-03-30 `Cupola`
- 2022-06-08 `Fuha`
- 2023-07-12 `e o（Instrumental）`
- 2025-07-30 `健忘者たち（The Forgetful Adventurers）`
- 2025-09-05 `Moving Still Life`
- 2025-10-08 `ホウセンカ Original Soundtrack`
- 2025-10-08 `Stand By Me feat. 角銅真実（cover）`
- 2026-04-18 `踊るノアール`

## 2026-11-29 再確認

- `Summer Soul [12inch Analog]`の面割りを、cero公式ディスコグラフィー（source_cero_music_004）とKAKUBARHYTHM作品ページ（source_cero_music_002）で再確認した。両資料とも2面に各1曲（Original、OMSB Remix）を掲載する。面表記は前者がSIDE A／B、後者がA／AAで異なるため両方を記録した。

## 制約

- KAKUBARHYTHM YouTubeチャンネルの全動画API取得は未実施。公式VIDEO一覧とcero official channel公開フィードでは、2020年以降の未採用MV/PV/lyric videoは未発見。
- 今回は現物、中古市場、各種配信ストアの詳細ページまでは進んでいない。現物依存の旧作詳細クレジットは`unresolved.md`へ残した。
