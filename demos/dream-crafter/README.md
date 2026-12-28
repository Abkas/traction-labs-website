# Dream Crafter demo

A clickable copy of the Dream Crafter screens for the website, at `/demo/dream-crafter/`. It has made-up sample data and no server: nothing is sent, saved or made, and a refresh starts it again.

The screens come from the app's own private repo and are only read while building. This folder holds what stands in for its server.

## Build it again

Run this in the website folder, with the app folder at `../video auto/dreamcrafter-web` and its packages installed (or set `DC_APP` to where it is):

```
node demos/dream-crafter/build.mjs
```

It checks the types, then writes `demo/dream-crafter/`. If the app has changed too much, it stops and names the file to look at in the `EDITS` list.

## What is where

- `src/sample.ts`: projects, storyboards, stories and voices. Dates count back from today.
- `src/store.ts`: the pretend server, with the waiting times in one place.
- `src/buddy.ts`: the helper's prepared answers.
- `src/main.tsx`, `src/demo.css`: start, the strip on top, and the small messages for uploads and downloads.
- `make-media.mjs`: makes the small pictures and films in `demo/dream-crafter/media`. Only needed when the samples change. Needs ffmpeg and internet.

The other films are the website's own, from `/work/`. If one of them is renamed or removed there, change `src/sample.ts` too.
