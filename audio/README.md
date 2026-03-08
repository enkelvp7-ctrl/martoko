# 🎵 Audio Folder

Place your music file here before opening the project in a browser.

## Required filename

```
merry-christmas-mr-lawrence.mp3
```

The file **must** be named exactly as above (all lowercase, hyphens, `.mp3`).

## Where to download

Search for the **piano / instrumental** version of:

> **"Merry Christmas, Mr. Lawrence"** — Ryuichi Sakamoto (1983)

Suggested sources:
- **yt-dlp** (command-line): `yt-dlp -x --audio-format mp3 "URL"`
  - Search YouTube for: *"Merry Christmas Mr Lawrence piano Ryuichi Sakamoto"*
- **Free piano renditions**: [musescore.com](https://musescore.com) — search the title, download MP3
- **Royalty-free alternative**: [pixabay.com/music](https://pixabay.com/music/) → search *"piano gentle"*
- **Your own rip**: Original OST album — *Merry Christmas, Mr. Lawrence* (1983)

## Optional OGG fallback

For maximum browser compatibility, also provide:
```
merry-christmas-mr-lawrence.ogg
```
The `<audio>` element in `index.html` tries `.mp3` first, then `.ogg`.

## Adjusting volume

Open `js/music.js` and change the target volume in this line:

```js
fadeVol(0, 0.50, 2500);   // ← 0.50 = 50% volume, change as needed (0–1)
```
