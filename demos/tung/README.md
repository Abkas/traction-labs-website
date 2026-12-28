# Tung demo

The real screens of Tung (our AI marketing intern) with made-up sample data. Front end only: no server, no login, no network calls, nothing is stored. Shown at `/demo/tung/`.

- `data.ts`: the sample shops, posts, plans, series and emails. Dates are relative to today.
- `answers.ts`: what Tung answers in the chat.
- `store.ts`: the fake server. Every function the app calls has an answer here, checked against the app's own types.
- `convex-react.tsx`, `clerk.tsx`, `sonner.ts`, `stubs.tsx`, `boot.ts`: stand-ins for the server, the login and the browser features the demo must not use.
- `slides/`: the pictures of the sample carousels. Videos and posters come from `/work/` on this site.

## Rebuild

The app's source is private and is not in this repo. Point `TUNG_SRC` at a copy of it that has its `node_modules` and a `private-words.txt` (one word per line that must never be public: client names, people, internal hosts; never put that list in this repo). Then from the root of this repo:

```
TUNG_SRC=/path/to/tung node demos/tung/build.mjs
```

It checks the types, builds into `demo/tung/`, and stops if a function has no answer, if a text it changes in the app is gone, or if a private word is in the output. Commit `demo/tung/` after it.

Open one page directly: `/demo/tung/#/b/momo-dai/calendar`. The shops are `momo-dai`, `himali-perfume` and `saathi-chiya`.

Rules: only invented shops, `@example.com` addresses and no made-up results (views, sales).
