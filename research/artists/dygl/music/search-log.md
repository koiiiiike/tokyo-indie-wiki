# DYGL作品・楽曲検索記録

| 日付 | 対象 | 検索・確認先 | 結果 | 採用・保留 |
|---|---|---|---|---|
| 2026-07-08 | 作品一覧 | Apple iTunes Search API artist ID 1109965679 | アーティスト行を除く25作品を取得 | 作品索引・版索引へ採用 |
| 2026-07-08 | 曲順 | Apple iTunes Search API collection lookup | 25作品の曲順を取得。米国カタログで欠番がある`Songs of Innocence & Experience`は日本カタログで補完 | 曲順へ採用 |
| 2026-07-08 | 公式作品情報 | https://dayglotheband.com/wp-json/wp/v2/discography?per_page=100&_embed | 公式サイト現行ディスコグラフィー22件、本文クレジット、画像URLを取得 | 公式サイトにある作品は優先資料として採用 |
| 2026-07-08 | 2015年初作品 | 既存`discography.md`、Spincoaster記事 | `EP #1`が初作品、カセットと配信であることを確認 | 実在確認。曲順は未確認 |
| 2026-07-08 | 公式映像 | https://dayglotheband.com/wp-json/wp/v2/videos?per_page=100 | 公式サイト動画20件を取得 | MV候補9件、ライブ・Official Audioを除外 |
| 2026-07-08 | YouTube URL | YouTube検索結果HTML、各watchページ | 公式チャンネル`DYGL`投稿の9件を確認。watchページの`uploadDate`を取得 | `video-index.md`へ採用 |
| 2026-07-08 | ジャケット | 公式サイト`_embed`画像、Apple `artworkUrl100` | 公式サイト22画像、Appleのみ3画像を確認 | `image-index.md`へ採用。公開利用可否は不可/未許諾 |
| 2026-07-13 | 外部入力照合（`fromgpt-dygl-2026-07-09`） | `fromGPT/extracted/dygl_release_research_package/artists/dygl/summary.md`、`intake.md` | 入力の36候補のうち、現行正本に未登録の候補群が残ることを確認 | 未確認候補を`intake.md`と`unresolved.md`へ列挙。公式告知、Bandcamp、配信・流通資料による再監査が必要 |
| 2026-07-18 | 外部入力再監査（`fromgpt-dygl-2026-07-09`） | 公式Bandcamp、公式告知、レーベルBandcamp、Tower Records、Apple配信カタログ | 未登録8単独作品、V.A.参加2作、海外再発1版を一件ごとに再分類。EP #1の4曲、ライブ盤の20曲・ミックス・アートワークも確認 | `release-index.md`、`edition-index.md`、`song-index.md`、`versions.md`、`image-index.md`と`intake.md`へ反映 |
