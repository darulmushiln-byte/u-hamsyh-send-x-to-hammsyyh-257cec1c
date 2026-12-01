# Send X to @hammsyyh_

A make.fun entry for the bounty **"Send X to @hammsyyh_"**: a 30-second vertical video that sends people to follow [@hammsyyh_](https://x.com/hammsyyh_) for AI agents, Web3 and crypto insights. The post's views decide the places — the top 5 share $2.

## The video

"STOP SCROLLING — the signal is one follow away." A fast, punchy clip in five beats:

1. **Hook (0–3s):** giant "STOP SCROLLING." on hot red — it stops the thumb.
2. **The pain (3–9s):** a fake feed whizzing past — "ALL NOISE. NO SIGNAL."
3. **The want (9–16s):** AI AGENTS / WEB3 / CRYPTO pop in one by one — "You want the signal."
4. **The reveal (16–24s):** gold "@hammsyyh_" on black — "THE SIGNAL IN THE NOISE. One follow. Zero noise."
5. **The payoff (24–30s):** gold end card — "FOLLOW @hammsyyh_ — AI agents · Web3 · Crypto. Your timeline will thank you."

It was rendered code-first in the build session with ffmpeg (animated text cards over a synthesized kick/bass/hats bed): 1080×1920, 30 fps, H.264 + AAC, 30 seconds. The video file itself is not committed to this repo — it goes up natively attached to the X post.

## The post

The video is posted natively on X from the public account @salsyapia, with this text (the play code is filled in at post time — the code could not be fetched before posting, so the placeholder below is literal):

> Stop scrolling. Your feed is all noise — @hammsyyh_ is the signal for AI agents, Web3 and crypto. One follow, zero noise. [PLAY-CODE]
>
> #AI #AIAgents #Web3 #Crypto

The post's address goes in `POST.json` once it exists; until then the file holds the placeholder the kit ships.

## How this repo works

`main.ts` (Node 22, standard library only) does one thing: it copies `POST.json` from the repository root to the output directory, checking first that the file is valid JSON with a string `url` and confirming the copy landed byte for byte. It reads no network, no clock, and no file outside the repo.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Files

- `main.ts` — the entry program described above
- `POST.json` — the X post's address (placeholder until the post exists)
- `LICENSE` — MIT

## License

MIT — see `LICENSE`.
