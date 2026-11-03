# アーティスト記事作成進捗

この台帳は、管理者の一括調査・記事制作・レビューに使う共有の進捗記録である。以下の選定規則や全体状態の更新は通常の外部PRの義務ではない。依頼された提出範囲、提出者と管理者の受入判断の分担は[参加方法](../CONTRIBUTING.md)と[エージェント向け作業ガイド](../AGENTS.md)に従う。

このファイルを、アーティスト記事の作成状態とレビュー状態における唯一の進捗正本とする。調査進捗は`research/pilot-progress.md`で別に管理する。レビューの実施手順は`editorial/article-review.md`を参照する。

## 状態

- `unwritten`：記事未作成
- `writing`：記事作成中
- `article_draft`：記事は存在するが、追加調査、作品網羅確認、レビュー、修正のいずれかが残る
- `article_complete`：記事作成手順の確認項目を満たし、公開記事としてのレビューが完了

レビュー状態は記事作成状態と分けて管理する。

- `review_pending`：初回レビュー未着手
- `reviewing`：レビュー中
- `revision_needed`：レビュー済みで、修正または追加確認が必要
- `review_complete`：レビュー指摘の反映と確認が完了

## 運用規則

- 一度に作成するアーティスト記事は一組だけとする。
- ユーザーが次行こう、次のアーティスト、または同趣旨の指示をした場合、この一覧で`unwritten`のうちIDが最も小さい一組だけを選ぶ。
- 着手時に対象を`writing`へ更新する。
- Markdown記事を保存した後、残作業があれば`article_draft`、完了条件を満たせば`article_complete`へ更新する。
- 一覧を更新してから作業を終了し、次のアーティストには着手しない。
- 特定のアーティストが指定された場合は、その一組を優先する。
- レビュー作業は`editorial/article-review.md`に従い、一度に一組だけを扱う。
- ユーザーが次のレビュー、レビュータスク、または同趣旨の指示をした場合、「レビュー現在地」で`review_pending`のうちIDが最も小さい一組だけを選ぶ。

## 集計

- 対象：65組
- `unwritten`：0組
- `writing`：0組
- `article_draft`：65組
- `article_complete`：0組
- 次の対象：なし（全65組の初稿作成済み）

## レビュー現在地

- `review_pending`：0組
- `reviewing`：0組
- `revision_needed`：65組
- `review_complete`：0組
- 次のレビュー対象：なし（全65組の初回レビュー済み）

初回レビュー未着手の対象は下記の「記事作成一覧」で確認する。次の表には、レビューへ着手した対象だけを記載する。

| ID | アーティスト | レビュー状態 | 最終更新日 | 記事 | 残作業 |
|---|---|---|---|---|---|
| artist_0065 | 住所不定無職 | revision_needed | 2026-07-08 | [記事](../articles/artists/jusho-futei-mushoku.md) | 初回レビュー反映済み。初期自主制作音源の全作品名・発売情報、メンバーの在籍期間とヨーコの卒業時期、2007年の初ライブ日・会場、IN DA GOLD,の正確な発売日・レーベル・品番、参加作品の網羅、および2016年1月5日以後の住所不定無職名義の活動状態の確認が必要 |
| artist_0064 | mmm | revision_needed | 2026-07-08 | [記事](../articles/artists/mmm.md) | 初回レビュー反映済み。全参加作品の網羅確認、初ライブとmmm名義の使用開始時期、2013年の引退・2014年の復帰告知原文、Safe Modeの公式区分・フィジカル仕様、および各参加編成の正確な在籍期間の確認が必要 |
| artist_0063 | フジロッ久(仮) | revision_needed | 2026-07-08 | [記事](../articles/artists/fujirockkari.md) | 初回レビュー反映済み。参加作品を含む作品一覧の網羅確認、結成地・結成日・結成時の全メンバー・初ライブ、改称時期、鮎子・シマダボーイを含む編成変遷、2017年以後の活動状態、および超ライブ参加者の小池隼人／小杉隼人表記の確認が必要 |
| artist_0062 | オワリカラ | revision_needed | 2026-07-08 | [記事](../articles/artists/owarikara.md) | 初回レビュー反映済み。2008〜2009年の自主制作デモと参加作品の網羅確認、厳密な結成日・初ライブ日、2021年の活動休止時の公式告知、および2026年7月4日公演の実施確認が必要 |
| artist_0061 | 在日ファンク | revision_needed | 2026-07-08 | [記事](../articles/artists/zainichi-funk.md) | 初回レビュー反映済み。2007年結成時の完全な編成と伊藤大地から永田真毅への交代時期、参加作品の網羅、小金丸慧の正式加入の有無、改称の正確な時期、および2025年4月27日公演の実施と以後の活動状態の確認が必要 |
| artist_0060 | やけのはら | revision_needed | 2026-07-08 | [記事](../articles/artists/yakenohara.md) | 初回レビュー反映済み。初期ミックスCD・客演・リミックスの網羅確認、制作方法・演奏・楽曲上の特徴が分かる音楽性資料、ヤングリーフ EPの正確な配信日、RAW LIFEの出演年・名義、および2025年の告知公演の実施と以後の活動状態の確認が必要 |
| artist_0059 | おとぎ話 | revision_needed | 2026-07-08 | [記事](../articles/artists/otogivanashi.md) | 初回レビュー反映済み。初期シングル・参加作品の網羅確認、KIDS / クラッシュの正確な発売日・形態、牛尾健太と前越啓輔の正確な加入時期、および2026年の公式な活動状況の確認が必要 |
| artist_0058 | NATURE DANGER GANG | revision_needed | 2026-07-08 | [記事](../articles/artists/nature-danger-gang.md) | 初回レビュー反映済み。ライブ会場限定音源・支援返礼の付録CDを含む作品一覧、全時期の参加者と在籍期間、2013年5月の初ライブの正確な日付・公演名、THE BEST OF NDG NONSTOP MEGA MIXとBIG BOOTY BITCH EPの正確な発売日・規格、および2024年5月6日公演の実施と正式な活動再開の有無の確認が必要 |
| artist_0057 | STUTS | revision_needed | 2026-07-08 | [記事](../articles/artists/stuts.md) | 初回レビュー反映済み。プロデュース、リミックス、客演を含む参加作品の網羅確認、Orbitの正確な発売日、およびEutopia以後の公演別バンド編成の確認が必要 |
| artist_0056 | Negicco | revision_needed | 2026-07-07 | [記事](../articles/artists/negicco.md) | 初回レビュー反映済み。2003〜2010年の自主制作盤・参加作品・映像作品の網羅確認、旧メンバーの氏名・在籍期間、恋するねぎっ娘の正確な発売日・規格、および2026年7〜8月に告知された公演の実施確認が必要 |
| artist_0055 | 平賀さち枝 | revision_needed | 2026-07-07 | [記事](../articles/artists/hiraga-sachie.md) | 初回レビュー反映済み。CM音楽、声優、楽曲提供、客演を含む参加作品の網羅確認、No Music, No Lifeの収録仕様、10周年記念カセットの規格品番、および2024年10月以後の活動状態の確認が必要 |
| artist_0054 | 岡田拓郎 | revision_needed | 2026-07-07 | [記事](../articles/artists/okada-takuro.md) | 初回レビュー反映済み。全映画音楽・劇伴、プロデュース・ミックス・演奏参加作品の網羅確認、Railsの正確な発売日、およびThe Beach EPの12インチ版の発売情報確認が必要 |
| artist_0053 | ラッキーオールドサン | revision_needed | 2026-07-07 | [記事](../articles/artists/lucky-old-sun.md) | 初回レビュー反映済み。参加作品の網羅確認、自主制作CD-R海へと続く道の正確な頒布日、2013年末頃の正確な結成日・初ライブ日・会場、前身バンド名、kitiからNEWFOLKへの移行時期、およびラッキーオールドサン名義終了とTsagaan Sar名義開始の正確な日付の確認が必要 |
| artist_0052 | 折坂悠太 | revision_needed | 2026-07-07 | [記事](../articles/artists/orisaka-yuta.md) | 初回レビュー反映済み。客演・コンピレーション参加作品の網羅確認、合奏・重奏・ばんど各編成の名称変更／併存関係と参加者の時系列、および2026年発表曲シミレ（feat. 柴田聡子）の正式発売日・媒体の確認が必要 |
| artist_0051 | YOUR SONG IS GOOD | revision_needed | 2026-07-07 | [記事](../articles/artists/your-song-is-good.md) | 初回レビュー反映済み。初期自主制作作品・参加作品の網羅確認、初期正規メンバーとベーシスト交代を含む編成変遷、初期7インチの正式題名・正確な発売日・品番、および2015年Shimokitazawa Indie Fanclubの出演日・会場・実施確認が必要 |
| artist_0050 | Ykiki Beat | revision_needed | 2026-07-07 | [記事](../articles/artists/ykiki-beat.md) | 初回レビュー反映済み。初期自主配信作品・参加作品の網羅確認、Tired of DreamsとForeverデジタル版の正確な配信日、初ライブ会場の店舗、2016年末以後の活動状態、および活動休止時の5人編成の継続確認が必要 |
| artist_0049 | VIDEOTAPEMUSIC | revision_needed | 2026-07-07 | [記事](../articles/artists/videotapemusic.md) | 初回レビュー反映済み。初期自主制作盤・シングル・参加作品の網羅確認、ニュービデオとSummer of Deathの正確な頒布日・規格、1泊2日・Slumber Party Girl's Diary・熱海へ行くつもりじゃなかったの正確な発売日・レーベル・品番の確認が必要 |
| artist_0048 | SaToA | revision_needed | 2026-07-07 | [記事](../articles/artists/satoa.md) | 初回レビュー反映済み。初期デモCD-Rと自主制作CD SaToAの同一性・発売情報、Spring chorusとSummer chorusの正確な発売日、2025年10月22日以後の活動状態、および現編成の継続確認が必要 |
| artist_0047 | Hi,how are you? | revision_needed | 2026-07-07 | [記事](../articles/artists/hi-how-are-you.md) | 初回レビュー反映済み。2012年自主制作CD-R、ZOMBIE FOREVERの初カセット、Homecomingsとのスプリット作品、参加作品の網羅確認、および馬渕モモの活動停止・再開時期と現在の固定メンバー制度の確認が必要 |
| artist_0046 | トクマルシューゴ | revision_needed | 2026-07-07 | [記事](../articles/artists/shugo-tokumaru.md) | 初回レビュー・サポート参加者追加調査反映済み。P-VINE一覧外の参加作品、初期海外限定盤を含む作品一覧の網羅確認と、Night Pieceの版別発売日・規格の確認が必要 |
| artist_0045 | GELLERS | revision_needed | 2026-07-07 | [記事](../articles/artists/gellers.md) | 初回レビュー反映済み。結成年、各メンバーとHara Kazutoshiの在籍期間・担当、咲きっぽの正確な発売日・形態、参加作品の網羅、2018年以後のライブ履歴、および現在の活動状態の確認が必要 |
| artist_0044 | Enjoy Music Club | revision_needed | 2026-07-07 | [記事](../articles/artists/enjoy-music-club.md) | 初回レビュー反映済み。2012年末のCD-Rと2013年2月3日頒布版の同一性・書誌、Vibes EPとEMCのラップ道7インチの詳細、参加作品の網羅、および2024年以後のライブ活動再開状況の確認が必要 |
| artist_0043 | DATS | revision_needed | 2026-07-07 | [記事](../articles/artists/dats.md) | 初回レビュー反映済み。初期ドラマー、清水旺の脱退時期を含む初期編成、参加作品の網羅、2023年以後の活動状態、および2022年時点の4人の在籍継続確認が必要 |
| artist_0042 | uminecosounds | revision_needed | 2026-07-07 | [記事](../articles/artists/uminecosounds.md) | 初回レビュー反映済み。参加作品の網羅確認、制作方法・演奏・楽曲上の特徴が分かる音楽性資料、2022年以後の活動状態、および4人の在籍継続の確認が必要 |
| artist_0041 | Have a Nice Day! | revision_needed | 2026-07-07 | [記事](../articles/artists/have-a-nice-day.md) | 初回レビュー反映済み。初期作品・配信シングル・参加作品の網羅確認、初期から現在までのライブ編成・メンバー変遷、初期CD-Rの正確な発売日・仕様、および2016年以後の録音参加者とライブ参加者の区別確認が必要 |
| artist_0040 | 壊れかけのテープレコーダーズ | revision_needed | 2026-07-07 | [記事](../articles/artists/kowarekake-no-tape-recorders.md) | 初回レビュー反映済み。参加作品の網羅確認、正式な読み、初期編成のshino51からshinoへの表記変更時期、および2025年6月24日以後のバンド本体の活動状況確認が必要 |
| artist_0039 | 太平洋不知火楽団 | revision_needed | 2026-07-07 | [記事](../articles/artists/taiheiyo-shiranui-gakudan.md) | 初回レビュー反映済み。初期自主制作CD3作とNAGISAにての正確な発売日、THE ROCKの一般流通開始日、および2025年以後の活動状態と3人の在籍継続の確認が必要 |
| artist_0038 | SuiseiNoboAz | revision_needed | 2026-07-07 | [記事](../articles/artists/suiseinoboaz.md) | 初回レビュー反映済み。音楽性の制作方法・演奏・楽曲上の特徴、初期自主制作CD-R二作の題名・頒布日・形態、HAVE A NICE DAY BABYLON TOKYOの発売日、3020 7"edit / SUPER BLOOMの実発売日、および高野メルドー・河野岳人・矢野有斗を含む2014年以後の編成変遷の確認が必要 |
| artist_0037 | 来来来チーム | revision_needed | 2026-07-07 | [記事](../articles/artists/rairairai-team.md) | 初回レビュー反映済み。1st DEMOの題名・発表日・形態・頒布情報、元メンバー大竹康範の担当・在籍期間、現メンバー4名の加入時期・担当変遷、および結成時編成の確認が必要 |
| artist_0036 | 吉田ヨウヘイgroup | revision_needed | 2026-07-07 | [記事](../articles/artists/yoshida-yohei-group.md) | 初回レビュー反映済み。題名不明の初期CD-Rの題名・頒布日・名義、時点別メンバーの正式な加入・脱退時期、2017年以降の編成変遷、および2025年の固定メンバーと活動状態の確認が必要 |
| artist_0035 | 森は生きている | revision_needed | 2026-07-07 | [記事](../articles/artists/mori-wa-ikiteiru.md) | 初回レビュー反映済み。初期自主制作CD-R・参加作品の網羅確認、久山直道の一時脱退後を含む解散時編成、および公式解散声明・最終公演の確認が必要 |
| artist_0034 | マンタ・レイ・バレエ | revision_needed | 2026-07-07 | [記事](../articles/artists/mantarayballet.md) | 初回レビュー反映済み。岡田・片岡のフルネーム、青出木悠人を含む全メンバーと担当、2014年以後の活動履歴、休止・解散の有無、および2012年以前の作品の有無の確認が必要 |
| artist_0033 | 蓮沼執太フィル | revision_needed | 2026-07-07 | [記事](../articles/artists/shuta-hasunuma-philharmonic.md) | 初回レビュー反映済み。フィル・プレイズ・フィル、日比谷、時が奏でる、参加作品を含む作品一覧の網羅確認、2010年oval日本公演の初演日・会場・出演者、および時期別の加入・離脱とゲスト参加の確認が必要 |
| artist_0032 | トリプルファイヤー | revision_needed | 2026-07-07 | [記事](../articles/artists/triple-fire.md) | 初回レビュー反映済み。初期音源、映画・放送等の劇伴、参加作品を含む作品一覧の網羅確認と、エキサイティングフラッシュの2012年5月／8月13日の発売日差、月光密造の夜の全開催記録の確認が必要 |
| artist_0031 | どついたるねん | revision_needed | 2026-07-07 | [記事](../articles/artists/dotsuitarunen.md) | 初回レビュー反映済み。ドツノポリス、会場限定盤、無料配布盤、映像作品、シングル、参加作品を含む作品一覧の網羅確認と、初期活動休止・再開の経緯、冷牟田敬を含む時期別編成の確認が必要 |
| artist_0030 | 柴田聡子 | revision_needed | 2026-07-07 | [記事](../articles/artists/shibata-satoko.md) | 初回レビュー反映済み。客演・参加作品の網羅確認、2010年の初ライブ、2015年Shimokitazawa Indie Fanclubの出演日・会場・時刻、および柴田聡子inFIREの結成時期・編成変遷の確認が必要 |
| artist_0029 | ザ・なつやすみバンド | revision_needed | 2026-07-07 | [記事](../articles/artists/natsuyasumi-band.md) | 初回レビュー反映済み。初期自主制作盤、参加作品の網羅確認、初期ギタリストの氏名・在籍期間、活動休止の公式告知原文、および2011年Shimokitazawa Indie Fanclubの出演会場・入場規制の独立資料確認が必要 |
| artist_0028 | 昆虫キッズ | revision_needed | 2026-07-07 | [記事](../articles/artists/konchu-kids.md) | 初回レビュー反映済み。初期自主制作CD-R、参加作品、Around Tokyo各物理盤の正確な頒布日・仕様、Around Kyotoの元媒体、および映像版Around Tokyoの巻号・仕様の確認が必要 |
| artist_0027 | カメラ＝万年筆 | revision_needed | 2026-07-07 | [記事](../articles/artists/camera-stylo.md) | 初回レビュー反映済み。O.7・0.5・CUL-DE-SUXの正確な表記・頒布日・仕様、参加作品の網羅、および2015年以降のユニット活動状態の確認が必要 |
| artist_0026 | 片想い | revision_needed | 2026-07-07 | [記事](../articles/artists/kataomoi.md) | 初回レビュー反映済み。2003〜2011年の自主音源、参加・提供・別名義作品の網羅確認、2012年アナログ2作の正確な発売日・品番、および2024〜2026年の8人全員の在籍状態確認が必要 |
| artist_0025 | 思い出野郎Aチーム | revision_needed | 2026-07-07 | [記事](../articles/artists/omoide-yaro-a-team.md) | 初回レビュー反映済み。参加・共同名義作品の網羅確認、2014年以前の自主音源の有無、長岡智顕の休止開始時期、2013年下北沢インディーファンクラブ出演の当日記録が必要 |
| artist_0024 | 王舟 | revision_needed | 2026-07-07 | [記事](../articles/artists/oh-shu.md) | 初回レビュー反映済み。客演・参加作品の網羅確認が必要 |
| artist_0023 | うみのて | revision_needed | 2026-07-07 | [記事](../articles/artists/uminote.md) | 初回レビュー反映済み。参加作品の網羅確認、デモ2作とライブ映像作品の発売日、2013年サーキットおよび2015年告知公演の実施確認が必要 |
| artist_0022 | あだち麗三郎 | revision_needed | 2026-07-07 | [記事](../articles/artists/adachi-reisaburo.md) | 初回レビュー反映済み。全参加作品の網羅確認と、風のうたが聴こえるかい？の2009年4月／6月5日の発売日差の確認が必要 |
| artist_0021 | oono yuuki band | revision_needed | 2026-07-07 | [記事](../articles/artists/oono-yuuki-band.md) | 初回レビュー反映済み。LEONIDSの正確な発売日・規格・品番と、初期作品・参加作品の網羅確認が必要 |
| artist_0020 | möscow çlub | revision_needed | 2026-07-07 | [記事](../articles/artists/moscow-club.md) | 初回レビュー反映済み。参加作品の網羅確認、Overlooked Works Back Thenカセットの正確な実発売日・仕様、2024年以降の活動状態と現行編成の確認が必要 |
| artist_0019 | ayU tokiO | revision_needed | 2026-07-07 | [記事](../articles/artists/ayu-tokio.md) | 初回レビュー反映済み。参加作品の網羅確認、初期カセット2作の正確な発売日・規格、および固定メンバーとサポート参加者の区別確認が必要 |
| artist_0018 | Alfred Beach Sandal | revision_needed | 2026-07-07 | [記事](../articles/artists/alfred-beach-sandal.md) | 初回レビュー反映済み。2010年自主CD-RとNight Bazaarカセット初版の正確な頒布日・規格、参加作品の網羅確認、および告知資料しかない公演の実施確認が必要 |
| artist_0017 | スカート | revision_needed | 2026-07-07 | [記事](../articles/artists/skirt.md) | 初回レビュー反映済み。インディーズ期の限定盤・会場盤、配信限定シングル、参加コンピレーションの網羅確認と、密造盤の正式題名・形態・頒布日の確認が必要 |
| artist_0016 | Taiko Super Kicks | revision_needed | 2026-07-07 | [記事](../articles/artists/taiko-super-kicks.md) | 初回レビュー反映済み。参加作品を含む作品一覧の網羅確認、2023年以後の活動状態、およびメンバー変遷の確認が必要 |
| artist_0015 | CAR10 | revision_needed | 2026-07-07 | [記事](../articles/artists/car10.md) | 初期作品追加調査反映済み。デモ第4・第5作、足利自主コンピ、2014年Record Store Day盤の正式題名を含む個別書誌・網羅確認、および2020年以後の編成確認が必要 |
| artist_0014 | LEARNERS | revision_needed | 2026-07-07 | [記事](../articles/artists/learners.md) | 初回レビュー反映済み。CHILDISH TONESおよびThe Swing Kidsとの2016年スプリット盤の正確な発売日確認が必要 |
| artist_0013 | NOT WONK | revision_needed | 2026-07-07 | [記事](../articles/artists/not-wonk.md) | 初回レビュー反映済み。初期デモ、生き埋めレコーズおよびKiliKiliVillaのコンピレーションを含む参加作品の書誌・網羅確認が必要 |
| artist_0012 | HAPPY | revision_needed | 2026-07-07 | [記事](../articles/artists/happy.md) | 初回レビュー反映済み。Mellow Fellow、CYM、STONE FREE、Pineal Wave、Unplugged in My Roomの正確な発売日・形態と、初期自主制作CD-Rを含む作品一覧の網羅確認が必要 |
| artist_0011 | Awesome City Club | revision_needed | 2026-07-07 | [記事](../articles/artists/awesome-city-club.md) | 初回レビュー反映済み。2017年後半〜2020年および2022年後半〜2025年初頭のシングルを含む作品一覧の網羅確認が必要 |
| artist_0010 | Homecomings | revision_needed | 2026-07-07 | [記事](../articles/artists/homecomings.md) | 初回レビュー反映済み。公式作品一覧のOTHER区分にある参加作品、初期カセット、アナログ再発を含む作品一覧の網羅確認が必要 |
| artist_0009 | cero | revision_needed | 2026-07-07 | [記事](../articles/artists/cero.md) | 初回レビュー反映済み。初期デモ2作、全シングル・映像作品・再発盤・参加作品を含む作品一覧の網羅確認と、21世紀の日照りの都に雨が降るの正確な発売日の確認が必要 |
| artist_0008 | シャムキャッツ | revision_needed | 2026-07-07 | [記事](../articles/artists/sham-cats.md) | 初回レビュー反映済み。初期自主制作盤を含む作品一覧の網羅確認、BGM・Demo Single Series・We were dinosaur in 2013の発売情報、Turntable Filmsとのスプリット盤の正式題名・発売日の確認が必要 |
| artist_0007 | never young beach | revision_needed | 2026-07-07 | [記事](../articles/artists/never-young-beach.md) | 初回レビュー反映済み。全シングル・配信作品・アナログ盤・参加作品を含む作品一覧の網羅確認と、HOUSE MUSICSの発売日・媒体の確認が必要 |
| artist_0006 | LUCKY TAPES | revision_needed | 2026-07-07 | [記事](../articles/artists/lucky-tapes.md) | 初回レビュー反映済み。公式一覧外の参加作品の網羅確認が必要 |
| artist_0005 | ミツメ | revision_needed | 2026-07-07 | [記事](../articles/artists/mitsume.md) | 初回レビュー反映済み。初期デモ3作、全シングル・配信作品・映像作品・参加コンピレーションを含む作品一覧の網羅確認が必要 |
| artist_0004 | Yogee New Waves | revision_needed | 2026-07-07 | [記事](../articles/artists/yogee-new-waves.md) | 初回レビュー反映済み。音楽性の具体的説明、初期メンバー、2013年自主制作盤、GUMの発売情報・作品一覧への反映確認が必要 |
| artist_0001 | DYGL | revision_needed | 2026-07-05 | [記事](../articles/artists/dygl.md) | 初回レビュー反映済み。作品一覧の追加照合が必要 |
| artist_0002 | uri gagarn | revision_needed | 2026-07-07 | [記事](../articles/artists/uri-gagarn.md) | 再レビュー反映済み。初期自主音源、参加コンピレーション、ep2、LOSTAGEとのスプリットの書誌・網羅確認と、現行編成の確認が必要 |
| artist_0003 | D.A.N. | revision_needed | 2026-07-07 | [記事](../articles/artists/dan.md) | 初回レビュー反映済み。D.A.N. ZINEの書誌・実在確認と、発売日未確定のリミックス3作の発売日確認が必要 |

## 記事作成一覧

| ID | アーティスト | 記事作成状態 | 最終更新日 | 記事・残作業 |
|---|---|---|---|---|
| artist_0001 | DYGL | article_draft | 2026-07-05 | [記事](../articles/artists/dygl.md)／初回レビュー反映済み、作品一覧の追加照合が必要 |
| artist_0002 | uri gagarn | article_draft | 2026-07-07 | [記事](../articles/artists/uri-gagarn.md)／再レビュー反映済み。初期自主音源、参加コンピレーション、ep2、LOSTAGEとのスプリットの書誌・網羅確認と、現行編成の確認が必要 |
| artist_0003 | D.A.N. | article_draft | 2026-07-07 | [記事](../articles/artists/dan.md)／初回レビュー反映済み。D.A.N. ZINEの書誌・実在確認と、発売日未確定のリミックス3作の発売日確認が必要 |
| artist_0004 | Yogee New Waves | article_draft | 2026-07-07 | [記事](../articles/artists/yogee-new-waves.md)／初回レビュー反映済み。音楽性の具体的説明、初期メンバー、2013年自主制作盤、GUMの発売情報・作品一覧への反映確認が必要 |
| artist_0005 | ミツメ | article_draft | 2026-07-07 | [記事](../articles/artists/mitsume.md)／初回レビュー反映済み。初期デモ3作、全シングル・配信作品・映像作品・参加コンピレーションを含む作品一覧の網羅確認が必要 |
| artist_0006 | LUCKY TAPES | article_draft | 2026-07-07 | [記事](../articles/artists/lucky-tapes.md)／初回レビュー反映済み。公式一覧外の参加作品の網羅確認が必要 |
| artist_0007 | never young beach | article_draft | 2026-07-07 | [記事](../articles/artists/never-young-beach.md)／初回レビュー反映済み。全シングル・配信作品・アナログ盤・参加作品を含む作品一覧の網羅確認と、HOUSE MUSICSの発売日・媒体の確認が必要 |
| artist_0008 | シャムキャッツ | article_draft | 2026-07-07 | [記事](../articles/artists/sham-cats.md)／初回レビュー反映済み。初期自主制作盤を含む作品一覧の網羅確認、BGM・Demo Single Series・We were dinosaur in 2013の発売情報、Turntable Filmsとのスプリット盤の正式題名・発売日の確認が必要 |
| artist_0009 | cero | article_draft | 2026-07-07 | [記事](../articles/artists/cero.md)／初回レビュー反映済み。初期デモ2作、全シングル・映像作品・再発盤・参加作品を含む作品一覧の網羅確認と、21世紀の日照りの都に雨が降るの正確な発売日の確認が必要 |
| artist_0010 | Homecomings | article_draft | 2026-07-07 | [記事](../articles/artists/homecomings.md)／初回レビュー反映済み。公式作品一覧のOTHER区分にある参加作品、初期カセット、アナログ再発を含む作品一覧の網羅確認が必要 |
| artist_0011 | Awesome City Club | article_draft | 2026-07-07 | [記事](../articles/artists/awesome-city-club.md)／初回レビュー反映済み。2017年後半〜2020年および2022年後半〜2025年初頭のシングルを含む作品一覧の網羅確認が必要 |
| artist_0012 | HAPPY | article_draft | 2026-07-07 | [記事](../articles/artists/happy.md)／初回レビュー反映済み。Mellow Fellow、CYM、STONE FREE、Pineal Wave、Unplugged in My Roomの正確な発売日・形態と、初期自主制作CD-Rを含む作品一覧の網羅確認が必要 |
| artist_0013 | NOT WONK | article_draft | 2026-07-07 | [記事](../articles/artists/not-wonk.md)／初回レビュー反映済み。初期デモ、生き埋めレコーズおよびKiliKiliVillaのコンピレーションを含む参加作品の書誌・網羅確認が必要 |
| artist_0014 | LEARNERS | article_draft | 2026-07-07 | [記事](../articles/artists/learners.md)／初回レビュー反映済み。CHILDISH TONESおよびThe Swing Kidsとの2016年スプリット盤の正確な発売日確認が必要 |
| artist_0015 | CAR10 | article_draft | 2026-07-07 | [記事](../articles/artists/car10.md)／初期作品追加調査反映済み。デモ第4・第5作、足利自主コンピ、2014年Record Store Day盤の正式題名を含む個別書誌・網羅確認、および2020年以後の編成確認が必要 |
| artist_0016 | Taiko Super Kicks | article_draft | 2026-07-07 | [記事](../articles/artists/taiko-super-kicks.md)／初回レビュー反映済み。参加作品を含む作品一覧の網羅確認、2023年以後の活動状態、およびメンバー変遷の確認が必要 |
| artist_0017 | スカート | article_draft | 2026-07-07 | [記事](../articles/artists/skirt.md)／初回レビュー反映済み。インディーズ期の限定盤・会場盤、配信限定シングル、参加コンピレーションの網羅確認と、密造盤の正式題名・形態・頒布日の確認が必要 |
| artist_0018 | Alfred Beach Sandal | article_draft | 2026-07-07 | [記事](../articles/artists/alfred-beach-sandal.md)／初回レビュー反映済み。2010年自主CD-RとNight Bazaarカセット初版の正確な頒布日・規格、参加作品の網羅確認、および告知資料しかない公演の実施確認が必要 |
| artist_0019 | ayU tokiO | article_draft | 2026-07-07 | [記事](../articles/artists/ayu-tokio.md)／初回レビュー反映済み。参加作品の網羅確認、初期カセット2作の正確な発売日・規格、および固定メンバーとサポート参加者の区別確認が必要 |
| artist_0020 | möscow çlub | article_draft | 2026-07-07 | [記事](../articles/artists/moscow-club.md)／初回レビュー反映済み。参加作品の網羅確認、Overlooked Works Back Thenカセットの正確な実発売日・仕様、2024年以降の活動状態と現行編成の確認が必要 |
| artist_0021 | oono yuuki band | article_draft | 2026-07-07 | [記事](../articles/artists/oono-yuuki-band.md)／初回レビュー反映済み。LEONIDSの正確な発売日・規格・品番と、初期作品・参加作品の網羅確認が必要 |
| artist_0022 | あだち麗三郎 | article_draft | 2026-07-07 | [記事](../articles/artists/adachi-reisaburo.md)／初回レビュー反映済み。全参加作品の網羅確認と、風のうたが聴こえるかい？の2009年4月／6月5日の発売日差の確認が必要 |
| artist_0023 | うみのて | article_draft | 2026-07-07 | [記事](../articles/artists/uminote.md)／初回レビュー反映済み。参加作品の網羅確認、デモ2作とライブ映像作品の発売日、2013年サーキットおよび2015年告知公演の実施確認が必要 |
| artist_0024 | 王舟 | article_draft | 2026-07-07 | [記事](../articles/artists/oh-shu.md)／初回レビュー反映済み。客演・参加作品の網羅確認が必要 |
| artist_0025 | 思い出野郎Aチーム | article_draft | 2026-07-07 | [記事](../articles/artists/omoide-yaro-a-team.md)／初回レビュー反映済み。参加・共同名義作品の網羅確認、2014年以前の自主音源の有無、長岡智顕の休止開始時期、2013年下北沢インディーファンクラブ出演の当日記録が必要 |
| artist_0026 | 片想い | article_draft | 2026-07-07 | [記事](../articles/artists/kataomoi.md)／初回レビュー反映済み。2003〜2011年の自主音源、参加・提供・別名義作品の網羅確認、2012年アナログ2作の正確な発売日・品番、および2024〜2026年の8人全員の在籍状態確認が必要 |
| artist_0027 | カメラ＝万年筆 | article_draft | 2026-07-07 | [記事](../articles/artists/camera-stylo.md)／初回レビュー反映済み。O.7・0.5・CUL-DE-SUXの正確な表記・頒布日・仕様、参加作品の網羅、および2015年以降のユニット活動状態の確認が必要 |
| artist_0028 | 昆虫キッズ | article_draft | 2026-07-07 | [記事](../articles/artists/konchu-kids.md)／初回レビュー反映済み。初期自主制作CD-R、参加作品、Around Tokyo各物理盤の正確な頒布日・仕様、Around Kyotoの元媒体、および映像版Around Tokyoの巻号・仕様の確認が必要 |
| artist_0029 | ザ・なつやすみバンド | article_draft | 2026-07-07 | [記事](../articles/artists/natsuyasumi-band.md)／初回レビュー反映済み。初期自主制作盤、参加作品の網羅確認、初期ギタリストの氏名・在籍期間、活動休止の公式告知原文、および2011年Shimokitazawa Indie Fanclubの出演会場・入場規制の独立資料確認が必要 |
| artist_0030 | 柴田聡子 | article_draft | 2026-07-07 | [記事](../articles/artists/shibata-satoko.md)／初回レビュー反映済み。客演・参加作品の網羅確認、2010年の初ライブ、2015年Shimokitazawa Indie Fanclubの出演日・会場・時刻、および柴田聡子inFIREの結成時期・編成変遷の確認が必要 |
| artist_0031 | どついたるねん | article_draft | 2026-07-07 | [記事](../articles/artists/dotsuitarunen.md)／初回レビュー反映済み。ドツノポリス、会場限定盤、無料配布盤、映像作品、シングル、参加作品を含む作品一覧の網羅確認と、初期活動休止・再開の経緯、冷牟田敬を含む時期別編成の確認が必要 |
| artist_0032 | トリプルファイヤー | article_draft | 2026-07-07 | [記事](../articles/artists/triple-fire.md)／初回レビュー反映済み。初期音源、映画・放送等の劇伴、参加作品を含む作品一覧の網羅確認と、エキサイティングフラッシュの2012年5月／8月13日の発売日差、月光密造の夜の全開催記録の確認が必要 |
| artist_0033 | 蓮沼執太フィル | article_draft | 2026-07-07 | [記事](../articles/artists/shuta-hasunuma-philharmonic.md)／初回レビュー反映済み。フィル・プレイズ・フィル、日比谷、時が奏でる、参加作品を含む作品一覧の網羅確認、2010年oval日本公演の初演日・会場・出演者、および時期別の加入・離脱とゲスト参加の確認が必要 |
| artist_0034 | マンタ・レイ・バレエ | article_draft | 2026-07-07 | [記事](../articles/artists/mantarayballet.md)／初回レビュー反映済み。岡田・片岡のフルネーム、青出木悠人を含む全メンバーと担当、2014年以後の活動履歴、休止・解散の有無、および2012年以前の作品の有無の確認が必要 |
| artist_0035 | 森は生きている | article_draft | 2026-07-07 | [記事](../articles/artists/mori-wa-ikiteiru.md)／初回レビュー反映済み。初期自主制作CD-R・参加作品の網羅確認、久山直道の一時脱退後を含む解散時編成、および公式解散声明・最終公演の確認が必要 |
| artist_0036 | 吉田ヨウヘイgroup | article_draft | 2026-07-07 | [記事](../articles/artists/yoshida-yohei-group.md)／初回レビュー反映済み。題名不明の初期CD-Rの題名・頒布日・名義、時点別メンバーの正式な加入・脱退時期、2017年以降の編成変遷、および2025年の固定メンバーと活動状態の確認が必要 |
| artist_0037 | 来来来チーム | article_draft | 2026-07-07 | [記事](../articles/artists/rairairai-team.md)／初回レビュー反映済み。1st DEMOの題名・発表日・形態・頒布情報、元メンバー大竹康範の担当・在籍期間、現メンバー4名の加入時期・担当変遷、および結成時編成の確認が必要 |
| artist_0038 | SuiseiNoboAz | article_draft | 2026-07-07 | [記事](../articles/artists/suiseinoboaz.md)／初回レビュー反映済み。音楽性の具体的説明、初期自主制作CD-R二作と映像作品の発売情報、および2014年以後の編成変遷の確認が必要 |
| artist_0039 | 太平洋不知火楽団 | article_draft | 2026-07-07 | [記事](../articles/artists/taiheiyo-shiranui-gakudan.md)／初回レビュー反映済み。初期自主制作CD3作とNAGISAにての正確な発売日、THE ROCKの一般流通開始日、および2025年以後の活動状態と3人の在籍継続の確認が必要 |
| artist_0040 | 壊れかけのテープレコーダーズ | article_draft | 2026-07-07 | [記事](../articles/artists/kowarekake-no-tape-recorders.md)／初回レビュー反映済み。参加作品の網羅確認、正式な読み、shinoの表記変更時期、2025年6月24日以後のバンド本体の活動状況確認が必要 |
| artist_0041 | Have a Nice Day! | article_draft | 2026-07-07 | [記事](../articles/artists/have-a-nice-day.md)／初回レビュー反映済み。初期作品・配信シングル・参加作品の網羅確認、初期から現在までのライブ編成・メンバー変遷、初期CD-Rの正確な発売日・仕様、および2016年以後の録音参加者とライブ参加者の区別確認が必要 |
| artist_0042 | uminecosounds | article_draft | 2026-07-07 | [記事](../articles/artists/uminecosounds.md)／初回レビュー反映済み。参加作品の網羅確認、音楽性の具体的説明、2022年以後の活動状態、および4人の在籍継続の確認が必要 |
| artist_0043 | DATS | article_draft | 2026-07-07 | [記事](../articles/artists/dats.md)／初回レビュー反映済み。初期ドラマー、清水旺の脱退時期を含む初期編成、参加作品の網羅、2023年以後の活動状態、および2022年時点の4人の在籍継続確認が必要 |
| artist_0044 | Enjoy Music Club | article_draft | 2026-07-07 | [記事](../articles/artists/enjoy-music-club.md)／初回レビュー反映済み。2012年末のCD-Rと2013年2月3日頒布版の同一性・書誌、Vibes EPとEMCのラップ道7インチの詳細、参加作品の網羅、および2024年以後のライブ活動再開状況の確認が必要 |
| artist_0045 | GELLERS | article_draft | 2026-07-07 | [記事](../articles/artists/gellers.md)／初回レビュー反映済み。結成年、各メンバーとHara Kazutoshiの在籍期間・担当、咲きっぽの正確な発売日・形態、参加作品の網羅、2018年以後のライブ履歴、および現在の活動状態の確認が必要 |
| artist_0046 | トクマルシューゴ | article_draft | 2026-07-07 | [記事](../articles/artists/shugo-tokumaru.md)／初回レビュー・サポート参加者追加調査反映済み。P-VINE一覧外の参加作品、初期海外限定盤を含む作品一覧の網羅確認と、Night Pieceの版別発売日・規格の確認が必要 |
| artist_0047 | Hi,how are you? | article_draft | 2026-07-07 | [記事](../articles/artists/hi-how-are-you.md)／初回レビュー反映済み。2012年自主制作CD-R、ZOMBIE FOREVERの初カセット、Homecomingsとのスプリット作品、参加作品の網羅確認、および馬渕モモの活動停止・再開時期と現在の固定メンバー制度の確認が必要 |
| artist_0048 | SaToA | article_draft | 2026-07-07 | [記事](../articles/artists/satoa.md)／初回レビュー反映済み。初期デモCD-Rと自主制作CD SaToAの同一性・発売情報、Spring chorusとSummer chorusの正確な発売日、2025年10月22日以後の活動状態、および現編成の継続確認が必要 |
| artist_0049 | VIDEOTAPEMUSIC | article_draft | 2026-07-07 | [記事](../articles/artists/videotapemusic.md)／初回レビュー反映済み。初期自主制作盤・シングル・参加作品の網羅確認、ニュービデオとSummer of Deathの正確な頒布日・規格、1泊2日・Slumber Party Girl's Diary・熱海へ行くつもりじゃなかったの正確な発売日・レーベル・品番の確認が必要 |
| artist_0050 | Ykiki Beat | article_draft | 2026-07-07 | [記事](../articles/artists/ykiki-beat.md)／初回レビュー反映済み。初期自主配信作品・参加作品の網羅確認、Tired of DreamsとForeverデジタル版の正確な配信日、初ライブ会場の店舗、2016年末以後の活動状態、および活動休止時の5人編成の継続確認が必要 |
| artist_0051 | YOUR SONG IS GOOD | article_draft | 2026-07-07 | [記事](../articles/artists/your-song-is-good.md)／初回レビュー反映済み。初期自主制作作品・参加作品の網羅確認、初期正規メンバーとベーシスト交代を含む編成変遷、初期7インチの正式題名・発売情報、および2015年Shimokitazawa Indie Fanclub出演の詳細確認が必要 |
| artist_0052 | 折坂悠太 | article_draft | 2026-07-07 | [記事](../articles/artists/orisaka-yuta.md)／作品一覧の追加調査・初回レビュー反映済み。客演・コンピレーション参加作品の網羅確認、各編成の時系列、およびシミレ（feat. 柴田聡子）の発売情報確認が必要 |
| artist_0053 | ラッキーオールドサン | article_draft | 2026-07-07 | [記事](../articles/artists/lucky-old-sun.md)／作品一覧の追加調査・初稿作成済み、初回レビューと参加作品の網羅確認が必要 |
| artist_0054 | 岡田拓郎 | article_draft | 2026-07-07 | [記事](../articles/artists/okada-takuro.md)／作品一覧の追加調査・初回レビュー反映済み。全映画音楽・劇伴、プロデュース・ミックス・演奏参加作品の網羅確認、Railsの正確な発売日、およびThe Beach EPの12インチ版の発売情報確認が必要 |
| artist_0055 | 平賀さち枝 | article_draft | 2026-07-07 | [記事](../articles/artists/hiraga-sachie.md)／作品一覧の追加調査・初回レビュー反映済み。参加作品の網羅確認、No Music, No Lifeの収録仕様、10周年記念カセットの規格品番、および2024年10月以後の活動状態の確認が必要 |
| artist_0056 | Negicco | article_draft | 2026-07-07 | [記事](../articles/artists/negicco.md)／作品一覧の追加調査・初回レビュー反映済み。2003〜2010年の自主制作盤・参加作品・映像作品の網羅確認、旧メンバーの氏名・在籍期間、恋するねぎっ娘の正確な発売日・規格、および2026年7〜8月に告知された公演の実施確認が必要 |
| artist_0057 | STUTS | article_draft | 2026-07-08 | [記事](../articles/artists/stuts.md)／作品一覧の追加調査・初回レビュー反映済み。プロデュース、リミックス、客演を含む参加作品の網羅確認、Orbitの正確な発売日、およびEutopia以後の公演別バンド編成の確認が必要 |
| artist_0058 | NATURE DANGER GANG | article_draft | 2026-07-07 | [記事](../articles/artists/nature-danger-gang.md)／作品一覧の追加調査・初稿作成済み、限定音源・全参加者の網羅確認と初回レビューが必要 |
| artist_0059 | おとぎ話 | article_draft | 2026-07-08 | [記事](../articles/artists/otogivanashi.md)／作品一覧の追加調査・初回レビュー反映済み。初期シングル・参加作品の網羅確認、KIDS / クラッシュの正確な発売日・形態、牛尾健太と前越啓輔の正確な加入時期、および2026年の公式な活動状況の確認が必要 |
| artist_0060 | やけのはら | article_draft | 2026-07-08 | [記事](../articles/artists/yakenohara.md)／作品一覧の追加調査・初回レビュー反映済み。初期ミックスCD・客演・リミックスの網羅確認、音楽性の具体的説明、ヤングリーフ EPの正確な配信日、RAW LIFEの出演年・名義、および2025年の告知公演の実施と以後の活動状態の確認が必要 |
| artist_0061 | 在日ファンク | article_draft | 2026-07-08 | [記事](../articles/artists/zainichi-funk.md)／作品一覧の追加調査・初回レビュー反映済み。2007年結成時の完全な編成とドラマー交代時期、参加作品の網羅、小金丸慧の正式加入、改称時期、および2025年4月27日公演の実施と以後の活動状態の確認が必要 |
| artist_0062 | オワリカラ | article_draft | 2026-07-08 | [記事](../articles/artists/owarikara.md)／作品一覧の追加調査・初回レビュー反映済み。2008〜2009年の自主制作デモと参加作品の網羅確認、厳密な結成日・初ライブ日、2021年の活動休止時の公式告知、および2026年7月4日公演の実施確認が必要 |
| artist_0063 | フジロッ久(仮) | article_draft | 2026-07-08 | [記事](../articles/artists/fujirockkari.md)／作品一覧の追加調査・初回レビュー反映済み。参加作品を含む作品一覧の網羅、結成・初期編成、改称時期、編成変遷、2017年以後の活動状態、および超ライブ参加者の表記確認が必要 |
| artist_0064 | mmm | article_draft | 2026-07-08 | [記事](../articles/artists/mmm.md)／作品一覧の追加調査・初回レビュー反映済み。全参加作品の網羅確認、初ライブ・名義使用開始時期、引退・復帰告知原文、Safe Modeの仕様、および各参加編成の在籍期間の確認が必要 |
| artist_0065 | 住所不定無職 | article_draft | 2026-07-08 | [記事](../articles/artists/jusho-futei-mushoku.md)／作品一覧の追加調査・初回レビュー反映済み。初期自主制作音源の全作品名・発売情報、メンバーの在籍期間とヨーコの卒業時期、初ライブ、IN DA GOLD,の書誌、参加作品の網羅、および2016年以後の活動状態の確認が必要 |
