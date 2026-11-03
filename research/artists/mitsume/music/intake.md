# ミツメ 調査入力照合

- 最終更新日：2026-07-19

ChatGPT等の外部調査パッケージは使用していない。移行元の旧索引と記事作成時の追加調査は候補の起点として用い、現在の`music/`正本には公式Discography、公式News、公式Video、当時の媒体資料で確認できた範囲だけを反映した。

## 利用した入力

| 入力ID | 原本 | 参照先 | 入力種別 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `legacy_discography` | 旧作品索引 | `../discography.md` | 移行元資料 | 2026-07-08 | `completed` |
| `article_supplement` | 記事作成時の作品一覧追加調査 | `../article-discography-supplement.md` | 既存調査記録 | 2026-07-08 | `completed` |

## 範囲と留意点

| 入力ID | 含まれるデータ | 対象範囲 | 出典の粒度 | 留意点 |
|---|---|---|---|---|
| `legacy_discography` | 主要アルバム、EP、シングルの題名・年・形態 | 2011–2022年の主要作 | 旧出典ID／公式・媒体資料 | 初期デモ、ライブ録音、参加作、後年配信を完全には含まない。 |
| `article_supplement` | `archives 01`、参加作、ライブ録音、配信シングル等の追加候補 | 2016–2022年の追加作品 | 公式News、作品ページ、媒体URL | 作品一覧確定の補助であり、曲順・クレジット・版差は正本側で別途確認する。 |

## 正本との差分・採否

| 入力ID | 対象 | 入力の主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `legacy_discography` | 2011–2016年の単独主要作 | アルバム、シングル、`TOUR 2014` | 公式Discography・特設で題名、日付、曲順、版を照合。 | 9作品 | `adopted` | `source_mt_music_001`〜`003`、各個別作品。 |
| `legacy_discography` | 2009–2010年頃の初期デモ | 3作の存在のみ | OTOTOY取材以外に題名・仕様を確定する資料なし。 | 作品数外 | `unresolved` | `release-index.md`除外候補、`unresolved.md` 作品・版1。 |
| `article_supplement` | `archives 01`、`密造盤`、`映像`、`archives 00`等 | 索引外の追加作品候補 | 公式News・流通・媒体を照合して作品単位で登録。`archives 00`は配布時期のみ確認し詳細を未確認に維持。 | 6作品 | `adopted` | `source_mt_music_004`〜`011`、各個別作品・`unresolved.md`。 |
| `article_supplement` | 2020–2022年の配信・ライブ録音 | `睡魔`、`ダンス`、`ジンクス`、`Basic`、`Ⅵ`、`メビウス` | 公式News・Discographyと照合し、発売日・曲順・映像を反映。 | 8作品 | `adopted` | `source_mt_music_008`〜`011`、`releases/`・`song-index.md`・`video-index.md`。 |
| `article_supplement` | `蜃気楼`MV候補 | ミツメ参加のMV | 実在・URL・制作者は確認できるが、公式チャンネルまたは公式告知への接続は未確定。 | 映像保留 | `unresolved` | `video-index.md`、`videos/shinkiro.md`、`unresolved.md` 映像4。 |

## 未解決事項

初期デモ、`mitsume archives 00`、参加作の詳細、`蜃気楼`の公式性は入力資料だけで確定しない。探索先と不足資料は`unresolved.md`に記録する。
