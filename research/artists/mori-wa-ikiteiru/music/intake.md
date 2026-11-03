# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_mori_20260711` | `fromGPT/packages/mori_wa_ikiteiru_release_research_package.zip` | `fromGPT/extracted/mori_wa_ikiteiru_release_research_package/` | 原本保持、コピー展開 | 2026-07-11 | `incorporated` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_mori_20260711` | releases 11件、track instances 47件、works 23件、summary、sources | 自主盤、本人作、コンピ、共同作、再発、バンド参加 | レコード／曲ごとのURLあり | `verified`等 | 入力の検証状態は引き継がない。カセット『煙夜の夢』がrelease配列から欠落 |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `gpt_mori_20260711` | コンピ3件、寺尾紗穂参加、LP2件、曲別版差 | 作品実在・曲順・版差、GPT入力外カセット、MV、画像、現物クレジット | P-VINE、Bandcamp、公式参加先、当時記事、旧調査 | `completed_for_round` |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_mori_20260711` | 日々の泡沫 | 2012-12-27、3曲CD-R | 旧正本は2012年末、流通日を追加確認。日付の盤面確認は未了 | 確認済み（精度注記） | `adopted` | releases/hibi-no-utakata.md |
| `gpt_mori_20260711` | Subterraneans V.A. | 帰り道 dub mixを収録 | Bandcampで9曲目を確認 | 確認済み | `adopted` | releases/subterraneans-va.md |
| `gpt_mori_20260711` | なんできみはぼくよりぼくのことくわしいの？／JAPAN'S NEXT | コンピ参加2件 | 公式・当時告知を追加導線として記録。詳細クレジット未確認 | 確認済み | `adopted` | release-index.md |
| `gpt_mori_20260711` | LP2件 | 1st LP、グッド・ナイト2LPを独立リリース扱い | 同じ作品の版として分離 | 版 | `merged_as_edition` | edition-index.md |
| `gpt_mori_20260711` | 煙夜の夢カセット | release配列に記載なし | P-VINE／当時記事で発売日、品番、2曲を確認 | 確認済み | `adopted` | releases/enyano-yume.md |
| `gpt_mori_20260711` | 楕円の夢 | 寺尾紗穂作の7曲目にバンド参加 | 公式ディスコグラフィーを根拠として記録 | 確認済み | `adopted` | releases/daen-no-yume.md |

## 新確定ゲート再照合（2026-07-19）

| 入力の区分 | 入力件数 | 正本との対応 | 採否・差分 |
|---|---:|---|---|
| release records | 11 | `release-index.md`の10作品と`edition-index.md`のLP2件 | 10作品を採用。入力が別releaseとしていた1st LPと『グッド・ナイト』2LPは親作品の版として統合し、入力のrelease配列外だったカセット『煙夜の夢』を正本へ追加した。 |
| track instances | 47 | `song-index.md`の24基準曲と各作品の再収録・別版 | 延べ収録として扱い、重複を除く基準曲数は24件。曲別の録音同一性・版差は`versions.md`と`unresolved.md`に分離した。 |
| works | 23 | `song-index.md`の24基準曲 | 入力の23件にはカセット由来の「煙夜」が含まれないため、確認済みのカセットB面を追加して24件とした。 |

入力の検証状態を正本へ引き継がず、追加・統合・未採用の理由を各個別記録と出典IDに記録している。

## 未解決事項

1. パッケージがLPの面割、2016年LPの曲別差、現物クレジットを示さないため、正本では未確認とした。
