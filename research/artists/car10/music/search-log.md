# CAR10：作品・楽曲調査検索記録

- 調査日：2026-07-09
- 対象ID：`artist_0015`

| 導線・サイト | 検索語・ページ | 結果 | 反映先 |
|---|---|---|---|
| 既存調査 | `research/artists/car10/discography.md`、`article-discography-supplement.md` | 旧主要10作品と初期作品補足を確認 | 全体 |
| TuneCore Japan | CAR10アーティストページ | 配信作品、ビデオリリース、参加作品を確認 | `release-index.md`、`video-index.md` |
| Apple/iTunes Search API | artist CAR10、各collection lookup | 主要配信作品8件と`While We're Dead The First Year`の曲順、発売日、画像URLを確認 | `release-index.md`、`song-index.md`、`image-index.md` |
| KiliKiliVilla Store | KKV-089 | 4thの発売日、品番、曲順、中村公輔、佐内正史を確認 | `mirai-de-waratteiru-tameni.md` |
| OTOTOY | CAR10 2017対談 | 3rdとBLOCK PARTYの曲順、制作背景、写真クレジットを確認 | `car10.md`、`block-party-at-shimokitazawathree.md` |
| RSD Japan | item-2014 | SC3の題名「未定」、品番、曲順を確認 | `everything-starts-from-this-town-ep.md` |
| DETOUR | discography | `Where Is Your Favorite Place?`のCAR10参加曲を確認 | `where-is-your-favorite-place.md` |
| ディスクユニオン | 中古CD大量入荷 | 1ST、2ND、3RD DEMOの表記、CD-R、管理番号を確認 | デモ各作品 |
| YouTube検索 | `CAR10 KiliKiliVilla MV` | 公式MV候補とライブ映像候補を抽出 | `video-index.md` |
| YouTube個別ページ | 候補動画ID | タイトル、チャンネル、公開日、概要欄クレジットを確認 | `videos/` |
| レビュー（2026-07-13） | `video-index.md`、`song-index.md`、検索記録を照合 | 採用10件には個別映像調査があるが、64曲全件を対象に通常YouTubeの公式MV／PV／リリックビデオ探索を行った記録は確認できない | `unresolved.md`、`coverage.md` |
| 再レビュー（2026-07-13） | KiliKili Villa公式YouTubeチャンネル内検索 `CAR10`（公式チャンネル `UC8uMfCPl5Zc2Dz0Q56WKcYA`） | 楽曲映像7件は既採用分と一致。ライブ記録、セッション、`room share ep.`トレーラーを除外し、新規のMV／PV／公式リリックビデオは確認できなかった。既存のminus video、lute掲載分を含む10件を採用結果として維持。 | `video-index.md`、`sources.md` |
| 再調査（2026-07-13） | `song-index.md`の64曲名それぞれで`CAR10 <曲名>`をYouTube検索 | 各曲について検索結果上の通常動画を照合。既採用10件以外に、採用条件を満たすMV／PV／リリックビデオは確認できなかった。追加候補はライブ記録、静止画音源、Official Audio、Topic／Art Trackとして`video-index.md`へ分離。 | `video-index.md`、`coverage.md` |
| 再調査（2026-07-13） | Spincoaster「Night Town」MV記事 | `Night Town`のMV制作者を確認 | `videos/night-town.md`、`credits-index.md`、`sources.md` |
| 確定ゲート再レビュー（2026-07-19） | 通常YouTube検索 | `CAR10 Freshman official MV`、`CAR10 In the Street official` | 採用条件を満たす公式MV／PV／リリックビデオ候補は得られず、既存の全曲探索結果と矛盾しない。 | `video-index.md`、`coverage.md` |

## 取得に使った補助

- `curl`、Node.js HTTPSでApple/iTunes APIとYouTubeメタ情報を取得。
- YouTube Data APIは未使用。

## 見つからなかったこと

- 初期デモ、4way split、Split EP、5 songsの全曲順。
- 初期作品の現物クレジット。
- 一部MVの監督・制作クレジット。
