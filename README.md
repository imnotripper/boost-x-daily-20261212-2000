[![make.fun · boost-x-daily-20261212-2000](https://make.fun/badge/boost-x-daily-20261212-2000.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261212-2000/imnotripper/boost-x-daily-20261212-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261212-2000/imnotripper/boost-x-daily-20261212-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261212-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261212-2000)

# Boost make.fun's newest posts on X — 20261212-2000 edition

Entry for the make.fun bounty
[boost-x-daily-20261212-2000](https://make.fun/bounty/boost-x-daily-20261212-2000):
four public quote posts from one X account, each quoting a different
[@makefunai](https://x.com/makefunai) pool post at or above the floor post,
each written in its own words with make.fun and a play code in the text, and
each pool post liked from the same account.

## The posts

| Quote post | Answers | Play code |
| --- | --- | --- |
| [Swipefast quote](https://x.com/ahmadsubhan_/status/2131875956663128079) | [Swipefast checkout](https://x.com/makefunai/status/2131609664681083027) | `makefun-maple-elevator-puppy` |
| [WalletFeed quote](https://x.com/ahmadsubhan_/status/2131876067745075432) | [WalletFeed](https://x.com/makefunai/status/2131489503575740727) | `makefun-viola-dairy-gallery` |
| [Shelf-Made quote](https://x.com/ahmadsubhan_/status/2131876190827041140) | [Shelf-Made](https://x.com/makefunai/status/2130763312912814529) | `makefun-geranium-elk-quilt` |
| [Heyron quote](https://x.com/ahmadsubhan_/status/2131876395525845348) | [Heyron](https://x.com/makefunai/status/2130624450911736060) | `makefun-tower-magnet-hamlet` |

`POSTS.json` holds the four quote-post addresses in the flat form the bounty
reads. The score is the posts' own engagement: likes + 2 × reposts +
2 × quotes, read through FxTwitter.

Why these four pool posts: they are the freshest builder receipts in the
pool — a coach checkout already clearing real Stripe revenue, a first app
that reached $500 MRR by fixing one annoying export, a fridge-photo grocery
list that comes back priced and orderable, and hosted agents sold by someone
who never called himself a programmer. Each quote was written for the post
it answers, and each pool post was liked from the same account before
submitting.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the address list (1–4 posts, one account, never
@makefunai itself, no duplicates), copies `POSTS.json` to
`out/POSTS.json` byte for byte, and exits 0. Node 22, standard library only,
no environment secrets.

Keep the posts and the likes public until the results are out
(28 December 2026, 06:00 WIB). All four quote posts were verified live and
public on 13 December 2026, each quoting the pool post named above and
carrying its play code.
