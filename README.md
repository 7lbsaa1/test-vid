# test-vid

A single-page listening page for one song: «أهو ده اللي صار» by Sayed Darwish.

- Player: [Plyr](https://github.com/sampotts/plyr) 3.7.8 (loaded from cdn.plyr.io) driving the YouTube IFrame API.
- Embed parameters: `rel=0`, `iv_load_policy=3`, `modestbranding=1`, `playsinline=1`, `controls=0` (Plyr draws its own controls), `hl=ar`, and the no-cookie host.
- Arabic RTL, mobile-first, static files only. No build step.

## Note on YouTube branding

YouTube's player still shows its own logo on hover/pause and in the fullscreen
top bar. Those are part of the YouTube player and cannot be removed without
breaking YouTube's terms of service, so they are left alone. The video ID is in
the page source and is visible to anyone who opens devtools; it is not hidden.
