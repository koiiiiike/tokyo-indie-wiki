# D.A.N. 調査入力照合

- 最終更新日：2026-07-19

ChatGPT等の外部調査パッケージは使用していない。以下の移行元資料と記事作成時の追加調査は候補の起点として用い、現在の`music/`正本へは公式資料・当時の掲載資料で確認できた範囲だけを反映した。

## 利用した入力

| 入力ID | 原本 | 参照先 | 入力種別 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `legacy_discography` | 旧作品索引 | `../discography.md` | 移行元資料 | 2026-07-08 | `completed` |
| `article_supplement` | 記事作成時の作品一覧追加調査 | `../article-discography-supplement.md` | 既存調査記録 | 2026-07-08 | `completed` |

## 範囲と留意点

| 入力ID | 含まれるデータ | 対象範囲 | 出典の粒度 | 留意点 |
|---|---|---|---|---|
| `legacy_discography` | 主要作品の題名・年・形態 | 2014–2025年の主要作品 | 旧出典ID／公式・媒体資料 | 全配信シングル・リミックス・再発を網羅しないと明記されており、作品母集団の上限にはしない。 |
| `article_supplement` | 2017年以後の配信・リミックス・アナログ作品、発売日候補 | 2017–2023年 | 公式ページURL単位 | 曲順・クレジット・版差は対象外のため、別途正本側で確認する。 |

## 正本との差分・採否

| 入力ID | 対象 | 入力の主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `legacy_discography` | 2014–2016年の初期主要作 | ZINE、EP、POOL、1stアルバムの実在・概略 | OTOTOYと公式RELEASE個別ページで照合。ZINEの現物詳細、EP曲順は未確認。 | 4作品 | `adopted` | `sources.md`の`source_music_dan_002`〜`005`、各個別作品調査。 |
| `legacy_discography` | 2017–2025年の主要作 | TEMPEST、Sonatine、Bend / Elephant、NO MOON、Daydreaming等 | 公式RELEASE／NEWSと照合し、取りこぼしを追加。 | 25作品 | `adopted` | `sources.md`の`source_music_dan_006`〜`025`、`release-index.md`。 |
| `article_supplement` | `Chance`／`Replica` | 配信シングルを別作品として列挙 | 公式12インチページが2曲を一作品として扱うため、`Chance / Replica`の配信版と12インチ版へ統合。 | `chance-replica` | `merged_as_edition` | `source_music_dan_008`、`releases/chance-replica.md`、`edition-index.md`。 |
| `article_supplement` | 2020–2023年の追加作品 | 配信・リミックス・共同作品を追加 | 公式RELEASEアーカイブで実在を確認し、25作品の母集団へ反映。日付・曲順が未確定の3リミックス等は未確認として維持。 | 該当15作品 | `adopted` | `source_music_dan_012`〜`024`、`unresolved.md` 3。 |
| `article_supplement` | 発売日未確定のリミックス3作 | 公式掲載はあるが年のみ | 公式アーカイブで実在は確認できるが、正確な発売日は未回収。 | 3作品 | `unresolved` | `releases/overthinker-stones-taro-remix.md`ほか、`unresolved.md` 3。 |

## 未解決事項

入力資料のみで詳細を確定していない範囲は、D.A.N. ZINE、EP、TEMPEST、個別リミックス等である。探索先と不足資料は`unresolved.md` 1–5に記録する。
