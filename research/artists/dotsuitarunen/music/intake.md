# 外部調査入力の照合

## 利用した入力

| 入力ID | 原本 | 展開先・参照先 | 受領状態 | 照合開始日 | 状態 |
|---|---|---|---|---|---|
| `gpt_dotsu_legacy_001` | `research/legacy/initial-llm/result_artist_0031.json` | 同ファイル（原本を変更しない） | `received` | 2026-07-11 | `reviewed` |

## 構造と範囲

| 入力ID | 含まれるデータ | 対象範囲 | 出典URLの粒度 | 信頼度表記 | 留意点 |
|---|---|---|---|---|---|
| `gpt_dotsu_legacy_001` | 基礎プロフィール、旧URL、概説 | 作品一覧は含まれない | URL単位 | なし | 「2007年結成」等を検証済み事実として引き継がない |

## 追加調査の計画

| 入力ID | パッケージから得た候補・不足 | 追加で確認する事項 | 優先する導線 | 状態 |
|---|---|---|---|---|
| `gpt_dotsu_legacy_001` | 公式URL、別名義SUSHI BOMBER、活動開始年 | 作品、版、曲順、映像、画像、初期／会場盤 | 公式、EVIL LINE、流通、Apple Music、YouTube | `completed_for_round` |

## 正本との差分・追加調査結果・採否

| 入力ID | 対象 | パッケージの主張 | 追加調査の結果・出典ID | 現行正本 | 採否 | 根拠・対応先 |
|---|---|---|---|---|---|---|
| `gpt_dotsu_legacy_001` | 結成年 | 2007年結成 | 前身2006年、改名2007年を既存資料で確認 | 音源正本の作品根拠には未使用 | `out_of_scope` | `../overview.md`、`../sources.md` source_dotsu_001 |
| `gpt_dotsu_legacy_001` | 公式URL | `dotsuitarunen.tokyo` | 現在の旧URLとして保持 | 本調査の探索導線 | `adopted` | `search-log.md` |
| `gpt_dotsu_legacy_001` | 作品情報 | なし | 流通・公式資料で追加確認 | 31件の確認済み作品、候補は除外表 | `adopted` | `release-index.md`、`sources.md` |

## 未解決事項

1. 専用のGPT作品調査パッケージは`fromGPT/packages/`に見当たらなかった。横断入力が新たに受領された場合は、同じ表へ追記して再照合する。
