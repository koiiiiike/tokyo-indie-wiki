# 楽曲記事

個別の楽曲記事をアーティスト別に置く。

```text
articles/songs/
└── <artist-slug>/
    ├── README.md
    └── <song-slug>.md
```

収録曲として確認できるだけの楽曲には空の記事を作らない。`music_video`または`lyric_video`として採用した公式映像があり、公式YouTubeの直接URLを確認できた楽曲を対象とする。各記事では、`# 楽曲名`の直下の最初の本文行に`[https://www.youtube.com/watch?v=動画ID]`を置く。詳細は[作品・楽曲記事作成手順](../../editorial/music-article-workflow.md)を参照する。

各アーティストの`README.md`は記事の所在、件数、候補、保留・採用外の具体的な理由を記録する索引であり、Cosense変換の対象に含めない。管理者の作業キューやPRのレビュー状態は記載しない。

## 既存記事の例外と未達項目

- [Homecomingsの索引](homecomings/README.md)にある共同名義9曲は、管理者の明示的な依頼により公式映像未確認のまま作成された既存の例外である。他の楽曲へ自動適用しない。
- [シャムキャッツの索引](sham-cats/README.md)にあるMODELSとLAY DOWNは、記事は存在するが公式YouTube直接URLが未確認である。記事の存在と不足事項を分けて記載し、既存本文と照合記録を保存する。

## 正本と共同名義

同じCosenseページに対応する本文は一つのMarkdownファイルで管理する。共同名義の楽曲も、保存先のアーティストを一つ決め、他の関係アーティストのREADMEから相対リンクで参照する。保存先は索引上の管理単位であり、単独名義を意味しない。

| 楽曲 | 正本 | 索引から参照するアーティスト |
|---|---|---|
| Horizon | [alfred-beach-sandal/horizon.md](alfred-beach-sandal/horizon.md) | Alfred Beach Sandal、STUTS |
| 白い光の朝に | [hiraga-sachie/shiroi-hikari-no-asa-ni.md](hiraga-sachie/shiroi-hikari-no-asa-ni.md) | 平賀さち枝、Homecomings |
| サークルゲームのなかで | [negicco/circle-game.md](negicco/circle-game.md) | Negicco |
| Walk With | [negicco/walk-with.md](negicco/walk-with.md) | Negicco |

編集するときは索引のリンク先を修正し、別の場所へ本文を複製しない。新しい正本は`<artist-slug>/`以下へ置き、楽曲フォルダ直下には置かない。共同名義の記事を数える場合は、各アーティストの索引上の参照数と、リポジトリ全体の正本ファイル数を区別する。

## アーティスト別索引

- [Alfred Beach Sandal](alfred-beach-sandal/README.md)
- [Awesome City Club](awesome-city-club/README.md)
- [ayU tokiO](ayu-tokio/README.md)
- [CAR10](car10/README.md)
- [cero](cero/README.md)
- [D.A.N.](dan/README.md)
- [DATS](dats/README.md)
- [DYGL](dygl/README.md)
- [Enjoy Music Club](enjoy-music-club/README.md)
- [GELLERS](gellers/README.md)
- [HAPPY](happy/README.md)
- [Have a Nice Day!](have-a-nice-day/README.md)
- [Hi,how are you?](hi-how-are-you/README.md)
- [Homecomings](homecomings/README.md)
- [LEARNERS](learners/README.md)
- [LUCKY TAPES](lucky-tapes/README.md)
- [mmm](mmm/README.md)
- [möscow çlub](moscow-club/README.md)
- [NATURE DANGER GANG](nature-danger-gang/README.md)
- [Negicco](negicco/README.md)
- [never young beach](never-young-beach/README.md)
- [NOT WONK](not-wonk/README.md)
- [oono yuuki band](oono-yuuki-band/README.md)
- [SaToA](satoa/README.md)
- [STUTS](stuts/README.md)
- [SuiseiNoboAz](suiseinoboaz/README.md)
- [Taiko Super Kicks](taiko-super-kicks/README.md)
- [uminecosounds](uminecosounds/README.md)
- [uri gagarn](uri-gagarn/README.md)
- [VIDEOTAPEMUSIC](videotapemusic/README.md)
- [Ykiki Beat](ykiki-beat/README.md)
- [Yogee New Waves](yogee-new-waves/README.md)
- [YOUR SONG IS GOOD](your-song-is-good/README.md)
- [あだち麗三郎](adachi-reisaburo/README.md)
- [うみのて](uminote/README.md)
- [おとぎ話](otogivanashi/README.md)
- [オワリカラ](owarikara/README.md)
- [カメラ＝万年筆](camera-stylo/README.md)
- [ザ・なつやすみバンド](natsuyasumi-band/README.md)
- [シャムキャッツ](sham-cats/README.md)
- [スカート](skirt/README.md)
- [トクマルシューゴ](shugo-tokumaru/README.md)
- [トリプルファイヤー](triple-fire/README.md)
- [フジロッ久(仮)](fujirockkari/README.md)
- [マンタ・レイ・バレエ](mantarayballet/README.md)
- [ミツメ](mitsume/README.md)
- [やけのはら](yakenohara/README.md)
- [ラッキーオールドサン](lucky-old-sun/README.md)
- [王舟](oh-shu/README.md)
- [岡田拓郎](okada-takuro/README.md)
- [壊れかけのテープレコーダーズ](kowarekake-no-tape-recorders/README.md)
- [吉田ヨウヘイgroup](yoshida-yohei-group/README.md)
- [昆虫キッズ](konchu-kids/README.md)
- [在日ファンク](zainichi-funk/README.md)
- [思い出野郎Aチーム](omoide-yaro-a-team/README.md)
- [柴田聡子](shibata-satoko/README.md)
- [住所不定無職](jusho-futei-mushoku/README.md)
- [森は生きている](mori-wa-ikiteiru/README.md)
- [折坂悠太](orisaka-yuta/README.md)
- [太平洋不知火楽団](taiheiyo-shiranui-gakudan/README.md)
- [平賀さち枝](hiraga-sachie/README.md)
- [片想い](kataomoi/README.md)
- [来来来チーム](rairairai-team/README.md)
- [蓮沼執太フィル](shuta-hasunuma-philharmonic/README.md)
