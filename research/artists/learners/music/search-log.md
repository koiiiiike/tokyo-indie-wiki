# LEARNERS：作品・楽曲調査 検索記録

- 対象ID：`artist_0014`
- 最終更新日：2026-07-13、2026-07-19

| 日付 | 対象 | 検索先 | 検索語・URL | 結果 | 反映先 |
|---|---|---|---|---|---|
| 2026-07-09 | 作品一覧 | 既存調査 | `../discography.md`、`../article-discography-supplement.md` | 主要作品8件、追加作品10件を移行元として確認 | `release-index.md` |
| 2026-07-09 | 配信作品 | Apple/iTunes Search API | `term=LEARNERS&country=JP&entity=album` | LEARNERS artistId 894975576の主要配信作品を確認。Rendez-Vous共同名義も確認 | `release-index.md`、`edition-index.md` |
| 2026-07-09 | LEARNERS | Apple/iTunes Lookup API | `id=1168775688&entity=song` | 13曲順を確認 | `song-index.md`、`releases/learners.md` |
| 2026-07-09 | MORE LEARNERS | Apple/iTunes Lookup API | `id=1198839505&entity=song` | 12曲順を確認 | `song-index.md`、`releases/more-learners.md` |
| 2026-07-09 | LEARNERS HIGH | Apple/iTunes Lookup API | `id=1433998389&entity=song` | 6曲順を確認 | `song-index.md`、`releases/learners-high.md` |
| 2026-07-09 | HELLO STRANGER | Apple/iTunes Lookup API | `id=1497859887&entity=song` | 8曲順を確認 | `song-index.md`、`releases/hello-stranger.md` |
| 2026-07-09 | Christmas EP | Apple/iTunes Lookup API | `id=1172752000&entity=song` | 2曲順を確認 | `song-index.md`、`releases/christmas-ep.md` |
| 2026-07-09 | Always On My Mind | Apple/iTunes Lookup API | `id=1456627705&entity=song` | 配信1曲を確認 | `song-index.md` |
| 2026-07-09 | つきかけ | Apple/iTunes Lookup API | `id=1514546952&entity=song` | 2曲順を確認 | `song-index.md` |
| 2026-07-09 | Twinkle Winter Day | Apple/iTunes Lookup API | `id=1632896172&entity=song` | 1曲を確認 | `song-index.md` |
| 2026-07-09 | 公式映像 | YouTube検索 | `LEARNERS ラーナーズ MV`、`LEARNERS HELLO STRANGER KiliKili Villa` | KiliKili VillaのMV相当6件を採用。Topic、ライブ、ツアーPVを除外 | `video-index.md` |
| 2026-07-13 | 公式映像探索の再現性 | 通常ウェブ検索 | `site:youtube.com/@KiliKiliVilla LEARNERS official music video`、`site:kilikilivilla.com LEARNERS discography` | 公式チャンネル全投稿を網羅的に列挙できる結果は得られなかった。既存の6採用件を否定する資料は得られなかったが、全楽曲・全期間の探索完了は確認できない | `unresolved.md`、`review.md` |
| 2026-07-18 | 公式チャンネル全投稿 | KiliKili Villa動画一覧 | `https://www.youtube.com/channel/UC8uMfCPl5Zc2Dz0Q56WKcYA/videos`（新しい順、公開154本を末尾まで読み込み） | LEARNERS名義の公開投稿11本を抽出。採用済みMV6本、ライブ映像4本、ツアー告知PV1本で、未記録のMV／PV／リリックビデオ候補はなかった。 | `video-index.md`、`unresolved.md`、`review.md` |
| 2026-07-18 | 全45楽曲との照合 | `song-index.md`と公式動画一覧 | 楽曲名45件と上記11投稿の題名・内容を照合 | MV／PV／リリックビデオとして採用できるのは既存6楽曲のみ。残る39楽曲について公式チャンネルの該当投稿はなく、ライブ4本・ツアー告知1本は採用外。 | `video-index.md`、`review.md` |
| 2026-07-18 | 通常YouTube検索 | YouTube検索 | `LEARNERS official MV PV lyric video`、`LEARNERS KiliKili Villa` | 検索結果の楽曲映像候補は公式一覧の6採用映像と既知のライブ映像に一致。追加の公式MV／PV／リリックビデオ候補なし。 | `video-index.md`、`review.md` |
| 2026-07-18 | 削除済み映像候補 | KiliKili Villa公式サイト内検索 | `https://kilikilivilla.com/?s=LEARNERS` | 検索結果として過去告知・削除済みYouTube URLを取得できなかった。公開一覧および通常YouTube検索にない削除済み映像の存在を示す公式告知も今回の探索では確認できない。 | `unresolved.md`、`review.md` |
| 2026-07-19 | 外部入力差分 | `fromGPT/packages/learners_release_research_package.zip`、KiliKiliVilla公式ストア | `KKV-150D` | 外部入力の29リリース記録を正本と照合し、索引外だったライブDVD`Absolute LEARNERS 200GIG at SHELTER`（2022-12-14、24曲）を公式ストアで確認。 | `release-index.md`、`edition-index.md`、個別調査、`song-index.md` |
| 2026-07-19 | DVDのみの4曲表記の映像探索 | 通常YouTube検索 | `LEARNERS`＋各曲名 | `FOOLS FALLIN IN LOVE`、`I WANT TO BE MY BABY`、`LOOKIN’ OUT MY DOOR`、`WALK LIKE EGYPTIAN`について、公式MV/PV/リリックビデオ候補は得られなかった。公式チャンネル全件照合の結果とも矛盾しない。 | `video-index.md`、`unresolved.md` |
