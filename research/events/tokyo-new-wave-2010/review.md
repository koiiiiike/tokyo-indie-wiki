# TOKYO NEW WAVE 2010：イベント記事レビュー

- レビュー日：2026-09-07
- 対象：親記事、TOKYO NEW WAVE 2010 vol.1、vol.2、GO BACK TO SHINJUKU
- 判定：`complete`

## 確認結果

- [x] 種別を、ライブ企画・コンピレーション・企画群として根拠資料で判定した。企画者、2010年限定の展開、確認済み開催回に出典がある。
- [x] 親記事に開催回ごとの出演者一覧を重複させず、開催回一覧は`editions/README.md`と整合する。
- [x] vol.1・vol.2は公開済みであり、それぞれの開催回別調査記録を確認した。従前の「記事化しない」という記述は現状と一致しないため削除した。
- [x] `sources.md`にsource_0007、source_0008、source_0009を統合し、vol.1・vol.2の公開記事にあるURL、基本情報、出演者、実施確認を正本から追跡できる。
- [x] vol.1はsource_0008の出演予定とsource_0007の開催記録を区別し、vol.2はsource_0005・source_0007の告知とsource_0009の現地レポートを区別した。
- [x] vol.2ではARTLESS NOTEの不参加とandymoriの実出演未確認を個別記録・未確認事項に残した。
- [x] GO BACK TO SHINJUKUも告知（source_0006）と実施確認（source_0003）を区別している。

## 是正台帳

| ID | 重要度 | 確認内容 | 修正先 | 再検査結果 | completeへの影響 |
|---|---|---|---|---|---|
| review_001 | high | vol.1・vol.2の公開記事に対応する詳細記録とsource_0007〜0009が正本に未統合 | `sources.md`、`editions/vol-1.md`、`editions/vol-2.md` | 出典台帳・台帳・個別記録・記事を照合済み | 影響なし |
| review_002 | medium | vol.1の告知出演者を実出演として扱う危険 | `editions/vol-1.md`、公開記事 | 出演予定として明記し、開催確認と分離済み | 影響なし |
| review_003 | medium | vol.2の告知と実演の差 | `editions/vol-2.md`、`unresolved.md` | 現地レポートの9名義に限定し不参加・未確認を記録済み | 影響なし |

## 再調査（2026-11-28）

- [x] vol.1の会場告知（source_0010）とCINRAの記事（source_0011）を追加し、開演時刻の差とコンピ収録者の記述の食い違いをconflict_0001・0002に記録した。シークレットゲストの実名は未確認のまま。
