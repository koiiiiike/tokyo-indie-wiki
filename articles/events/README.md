# イベント記事

イベント、自主企画、フェスティバル、シリーズ公演の記事を置き、企画全体と各開催回を分けて保存する。作業規則は[AGENTS.md](AGENTS.md)、調査・執筆手順は[イベント記事の手順](../../editorial/event-article-workflow.md)を参照する。

```text
articles/events/
  series/<event-slug>.md
  editions/<event-slug>/<edition-slug>.md
  one-offs/<event-slug>.md
```

- [作成候補と着手順](../../editorial/event-list.md)：作成候補と着手順の一覧
- [親イベント記事](series/README.md)：主催、開催期間、形式、特徴、開催回へのリンクを扱う親記事
- [開催回記事](editions/README.md)：日付、会場、出演者、その回に固有の内容を扱う開催回記事
- [単発公演記事](one-offs/README.md)：単発の企画・公演の記事

親記事と開催回記事のページ名は、ファイル名ではなく記事先頭の見出しで定める。開催回記事の命名は、原則として`YYYY.md`、月例企画では`YYYY-MM.md`、同年に複数回ある場合は公式回数または日付を加えたslugを使用する。
