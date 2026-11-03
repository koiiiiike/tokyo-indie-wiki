# 太平洋不知火楽団：音源調査検索記録

- アーティストID：`artist_0039`
- 記録開始日：2026-07-11
- 最終更新日：2026-07-19

| 導線・サイト | 検索語・ページ | 着手契機・外部入力ID | 結果 | 出典ID |
|---|---|---|---|---|
| 初期LLM入力 | `result_artist_0039.json` | `initial_llm_artist_0039` | 名称・編成・作品範囲の候補を抽出。正確性を引き継がず照合を開始 | intake.md |
| 既存調査 | `../discography.md`、`../sources.md` | 旧正本移行 | 主要10作品と既存の当時資料を確認 | source_tsg_001〜016 |
| Apple Music | アーティスト／各作品ページ | 旧索引外の配信版・NAGISAにての確認 | 2018年配信版、2011年シングルの3曲仕様、THE ROCKの配信年を確認 | source_tsg_music_003、004 |
| OTOTOY | THE ROCK、売春歌MV記事 | 作品曲順・映像探索 | CD版11曲＋㊙、品番、MVの直接URL・監督を確認 | source_tsg_music_005 |
| StoryWriter | ロ（ッ）クでな（お）しブルースMV | 全曲のYouTube公式映像探索 | MVの存在・一発録り制作を確認、URLは未取得 | source_tsg_music_006 |
| Yanagawa Records | ロックでなおしBEST商品ページ | 作品曲順・画像探索 | CD2枚20曲＋追加音源、収録順、表ジャケット参照を確認 | source_tsg_music_007 |
| OTOTOY | 2014復活ライブ記事 | 映像候補の実態確認 | Dancing Hellほかはライブ記録と判定し除外 | source_tsg_007 |
| Apple Music / AWA / TuneCore Japan | アーティスト・初期配信作品ページ | レビューで曲順・クレジットを再確認 | 初期4作、NAGISAにて、ベストの配信曲順を補完。不知火花火の5曲は作詞・作曲も確認。ARATASI-YOAKEは6曲中4曲名のみ回収 | source_tsg_music_009 |
| 音楽ナタリー | 2024年ベスト盤告知 | 公式楽曲映像を再探索 | 「たとえば僕が売れたら2024 / THE 1PPATU DORI （MV）」を確認し、`music_video`として採用。直URL・制作者は未回収 | source_tsg_music_010 |
| TuneCore Japan / Linkco | `ARATASI-YOAKE by 太平洋不知火楽団` | `partial`判定の未回収2曲名の再調査 | 配信代行の公開ページで6曲の完全曲順と全曲の作詞・作曲者を確認。「Dancing Hell」「ピント」を追加し、既存のWake up Dead Boy!の初出を同配信版へ確定。OGPの配信日2018-10-19はApple Musicの2018-10-18と不一致 | source_tsg_music_012 |
| 音楽ナタリー | 2024年ベスト盤告知のiframe | 2本の埋込からYouTube直接URLを確認（たとえば僕が売れたら2024：`C8zv_6FayjM`、ロ（ッ）クでな（お）しブルース：`BqIXYVLYcUs`） | source_tsg_music_010 | 楽曲記事と映像調査へ反映 |
| 正本横断照合 | 作品・版・楽曲・映像・画像・外部入力の再レビュー | 11作品、14版、49楽曲、採用映像3件、画像4件を索引・個別記録・カバレッジと照合。ARATASI配信版の6曲と2本の映像直接URLを再確認。 | 各索引、coverage.md、intake.md | complete確定ゲートへ記録 |

## 未発見・継続導線

- 初期CD-Rと2010年アルバム、DVDの現物（曲順・クレジット・アートワーク）。
- 公式YouTubeまたは当時告知（ロ（ッ）クでな（お）しブルースMVのURL・投稿日時）。
- 2018〜2024年配信の個別ストアページ（初回盤との収録差、NAGISAにての詳細）。
