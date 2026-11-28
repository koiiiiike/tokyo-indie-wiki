# 一般記事作成進捗

この台帳は、管理者の一括調査・記事制作・レビューに使う共有の進捗記録である。以下の選定規則や全体状態の更新は通常の外部PRの義務ではない。依頼された提出範囲、提出者と管理者の受入判断の分担は[参加方法](../CONTRIBUTING.md)と[エージェント向け作業ガイド](../AGENTS.md)に従う。

アーティスト、作品、楽曲以外の公開記事の進捗を管理する。アーティスト記事は`artist-progress.md`、作品・楽曲記事は`music-article-progress.md`を使用する。

## 状態

- `unstarted`：対象は決まっているが、調査・記事作成に未着手
- `researching`：調査記録を作成・更新中
- `research_and_writing`：調査と記事の初稿・更新を並行中
- `review_pending`：記事の目的に必要な調査範囲を満たし、レビュー待ち
- `reviewing`：公開記事レビュー中
- `revision_needed`：修正または追加確認が必要
- `article_complete`：確認とレビューが完了し、Markdown正本が完成
- `published`：Cosenseへ投稿し、公開後の本文照合まで完了

## 運用規則

- 一度に作成またはレビューする記事は一件だけとする。
- 新しい対象は、記事の目的、保存先、対応する調査記録を記載してから着手する。
- 一般記事の調査と執筆は`general-article-workflow.md`に従い、確認済みの範囲から並行して進める。
- 作業中の対象がある場合、「続き」はその対象を優先する。別の記事を指定された場合は指定を優先する。
- Cosenseへの投稿は、記事の完成やレビュー完了では自動的に行わない。ユーザーが明示的に依頼した場合だけ実行し、本文照合まで成功したときだけ`published`へ更新する。

## 記事一覧

| ID | 記事 | 種別 | 状態 | 最終更新日 | Markdown正本 | 調査記録・備考 |
|---|---|---|---|---|---|---|
| article_0001 | このWikiの見方 | サイト案内 | published | 2026-07-28 | [記事](../articles/how-to-use-this-wiki.md) | Cosenseへの投稿と本文照合を完了 |
| article_0002 | 東日本大震災と東京インディー | 読み物／時代背景 | published | 2026-07-28 | [記事](../articles/concepts/great-east-japan-earthquake-and-tokyo-indie.md) | Cosenseへの投稿と本文照合を完了。[調査記録](../research/topics/great-east-japan-earthquake-and-tokyo-indie/overview.md)。 |
| article_0003 | 新型コロナウイルス感染症と東京インディー | 読み物／時代背景 | research_and_writing | 2026-11-29 | [記事](../articles/concepts/covid-19-and-tokyo-indie.md) | [調査記録](../research/topics/covid-19-and-tokyo-indie/overview.md)。会場支援、閉店・再開、配信、制作、回顧の初稿。母集団の横断探索と主要会場の対応は未確認。 |
| event_0001 | Shimokitazawa Indie Fanclub | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/shimokitazawa-indie-fanclub.md) | [調査記録](../research/events/shimokitazawa-indie-fanclub/overview.md)。2011年回を確認。 |
| event_0002 | 月刊ウォンブ！ | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/gekkan-womb.md) | [調査記録](../research/events/gekkan-womb/overview.md)。2013年の確認範囲を記録。 |
| event_0003 | EASY | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/easy.md) | [調査記録](../research/events/easy/overview.md)。2014年・2015年の告知範囲を記録。 |
| event_0004 | WWMM（ワクワクミツメまつり） | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/wwmm.md) | [調査記録](../research/events/wwmm/overview.md)。2015年・2016年回を記録。 |
| event_0005 | とんちまつり | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/tonchi-matsuri.md) | [調査記録](../research/events/tonchi-matsuri/overview.md)。2012年回と2013年回を記録。 |
| event_0006 | NEWWW | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/newww.md) | [調査記録](../research/events/newww/overview.md)。2014年vol.1〜2019年vol.18を記録。 |
| event_0009 | RAW LIFE | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/raw-life.md) | [調査記録](../research/events/raw-life/overview.md)。2004年〜2006年の3開催回を確認。 |
| event_0007 | 月光密造の夜 | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/gekko-mitsuzou-no-yoru.md) | [調査記録](../research/events/gekko-mitsuzou-no-yoru/overview.md)。2008年の第1回〜2022年の第7回、出張版・真説を確認。 |
| event_0008 | TOKYO NEW WAVE 2010 | イベント／企画群 | published | 2026-09-07 | [記事](../articles/events/series/tokyo-new-wave-2010.md) | [調査記録](../research/events/tokyo-new-wave-2010/overview.md)。ライブ企画・コンピレーション・企画群として判定。 |
| event_0010 | 電気がなくても歌は歌える vol.1 | 単発公演 | published | 2026-09-07 | [記事](../articles/events/one-offs/denki-ga-nakutemo-uta-wa-utaeru-vol-1.md) | [調査記録](../research/events/denki-ga-nakutemo-uta-wa-utaeru-vol-1/overview.md)。告知を確認、実施・寄付実績は未確認。 |
| event_0011 | NO MUSIC! NO SENDAI! NO MIYAGI! | 単発公演 | published | 2026-09-07 | [記事](../articles/events/one-offs/no-music-no-sendai-no-miyagi.md) | [調査記録](../research/events/no-music-no-sendai-no-miyagi/overview.md)。イベントへの当日参加記録を確認、出演者別の実施・寄付実績は未確認。 |
| event_0012 | cero×田我流 東日本大震災チャリティライブ | 単発公演 | published | 2026-09-07 | [記事](../articles/events/one-offs/cero-tagaryu-great-east-japan-earthquake-charity-live.md) | [調査記録](../research/events/cero-tagaryu-great-east-japan-earthquake-charity-live/overview.md)。告知を確認、実施・配信・寄付実績は未確認。 |
| event_0013 | 東京BOREDOM | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/tokyo-boredom.md) | [調査記録](../research/events/tokyo-boredom/overview.md)。2009年〜2020年の確認範囲と、記事化した12開催回を記録。 |
| event_0014 | プチロックフェスティバル | イベント親記事 | published | 2026-09-07 | [記事](../articles/events/series/petit-rock-festival.md) | [調査記録](../research/events/petit-rock-festival/overview.md)。2010年〜2012年の3開催回を記録。 |
| event_0015 | フラットスリー | 単発公演 | published | 2026-09-07 | [記事](../articles/events/one-offs/flat-three.md) | [調査記録](../research/events/flat-three/overview.md)。2012年9月7日の公演を記録。 |
| event_0016 | SHELTER presents “New Young City” | 単発公演 | published | 2026-09-07 | [記事](../articles/events/one-offs/shelter-presents-new-young-city.md) | [調査記録](../research/events/shelter-presents-new-young-city/overview.md)。2012年2月6日の公演を記録。 |
