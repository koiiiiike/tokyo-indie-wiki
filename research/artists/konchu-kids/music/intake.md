# 外部調査入力の照合：昆虫キッズ

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| input_konchu_001 | `fromGPT/packages/konchu_kids_release_research_package.zip` | `fromGPT/extracted/konchu_kids_release_research_package/konchu_kids_release_research/` | received | 2026-07-11 | reviewed |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| input_konchu_001 | release 27件、track instance 253件、work 82件、source 29件 | 主作品、共同名義、Bandcamp live作、候補 | 作品ページ単位が中心 | verified等 | 入力のstatus・confidenceは引き継がない。版と作品の混在、2021年候補、Vol.6/映像の不一致を再確認した。 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| input_konchu_001 | 27候補、TOPIA 4/5曲差、初期CD-R、Around Tokyo系 | 本人・レーベル・流通資料で作品実在と曲順を照合。パッケージ外の既存調査を統合。 | P-VINE、音楽ナタリー、OTOTOY、Tower、本人Bandcamp | completed |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| input_konchu_001 | こおったゆめをとかすように LP | 独立releaseとして扱う | 同タイトル・同内容の媒体違い。LP曲順差があるため版として分離。 | 1作品＋2版 | merged_as_edition | edition-index.md |
| input_konchu_001 | MY FINAL FANTASY再発 | 独立releaseとして扱う | 2013年CD再発を確認。 | 1作品＋2版 | merged_as_edition | edition-index.md |
| input_konchu_001 | ABCD | 共同作 | 共同名義は確認したが、単独作品カタログから除外。 | 除外候補 | out_of_scope | release-index.md |
| input_konchu_001 | 初期CD-R | ユウとユウコのために候補 | 初期自主盤の存在は公式プロフィール／既存インタビューで示唆されるが、この題名は独立確認なし。 | candidate | unresolved | release-index.md, unresolved.md |
| input_konchu_001 | 変だ、変だ、変だ（2021） | 2曲配信候補 | mora検索断片のみ。詳細未確認。 | candidate | unresolved | release-index.md, unresolved.md |
| input_konchu_001 | BLUE GHOST TOUR FINAL | 2025年digital候補 | 記事の配信一覧は確認したが既存2CDとの同一性未確定。 | candidate | unresolved | release-index.md, unresolved.md |
| input_konchu_001 | Around Tokyo Vol.6 | CD-R又は映像 | Bandcamp音源と媒体報道の巻号が不一致。 | 作品、媒体partial | adopted | releases/0010-around-tokyo-vol-6.md |

## 新確定ゲート再照合（2026-07-19）

27リリース候補を、正本の作品数とは別に次のように再計数した。入力の`verified`等の状態は採用せず、既存の出典台帳・個別調査・未確認事項との対応を確認した。

| 正本での扱い | 件数 | 入力対象 | 確認結果 |
|---|---:|---|---|
| 確認済み作品として採用 | 21 | My Final Fantasy、text、Around Tokyo Vol.1–4・6–9、Around Kyoto、裸足の兵隊、ASTRA / クレイマー、クレイマー、裸足の兵隊 / ASTRA、こおったゆめをとかすように、みなしごep、BLUE GHOST、TOPIA、さようならからこんにちは、BLUE GHOST remind、Around Hiroshima & Shibuya + 1 | `release-index.md`の21行と各個別調査で実在・曲順・映像・画像探索を確認。 |
| 同一作品の版として統合 | 2 | こおったゆめをとかすように [LP]、My Final Fantasy [reissue] | `edition-index.md`のLP／再発行へ分離し、作品数へ重複計上しない。 |
| 共同名義として範囲外 | 1 | ABCD | バンド単独作品ではないため、索引外に保存。 |
| 候補として保留 | 3 | ユウとユウコのために、変だ、変だ、変だ（2021年配信候補）、BLUE GHOST TOUR FINAL | 一次資料または現物による実在・仕様・既存作品との同一性が不足。`release-index.md`と`unresolved.md`に探索先を記録。 |

合計27件。未確認候補の曲名・日付・版情報を正本へ推測で追加していない。
