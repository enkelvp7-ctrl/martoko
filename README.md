# 🌸 Tokyo Card — VS Code Project
### International Women's Day · For Sis in Japan

A cinematic greeting card featuring a Tokyo rainy-night skyline, sakura petals,
glass-drip rain, frosted card UI, and background music.

---

## 📁 Project Structure

```
tokyo-card/
├── index.html          ← Main HTML page
├── css/
│   └── style.css       ← All styles & animations
├── js/
│   ├── rain.js         ← Canvas rain + glass drips
│   ├── petals.js       ← Sakura petals
│   ├── intro.js        ← Intro → card transition & kanji pulse
│   └── music.js        ← HTML5 Audio player with fade
├── audio/
│   ├── README.md       ← Instructions for adding your MP3
│   └── merry-christmas-mr-lawrence.mp3   ← ⬅ ADD THIS FILE
└── README.md           ← This file
```

---

## 🚀 Setup in 5 Steps

### 1 · Install VS Code
Download from [code.visualstudio.com](https://code.visualstudio.com)

### 2 · Install Live Server extension
- Open VS Code → press `Ctrl+Shift+X` (Win/Linux) or `Cmd+Shift+X` (Mac)
- Search **"Live Server"** by Ritwick Dey → **Install**

> **Why Live Server?**  
> Browsers block audio loaded via `file://` for security.  
> Live Server serves files over `http://localhost:5500`, which allows audio playback.

### 3 · Open the project folder
File → **Open Folder** → select the `tokyo-card` folder.

### 4 · Add your MP3
- See `audio/README.md` for download sources
- Rename your file to: `merry-christmas-mr-lawrence.mp3`
- Drop it into the `audio/` folder

### 5 · Launch
- Right-click `index.html` in the Explorer sidebar
- Select **"Open with Live Server"**
- Browser opens at `http://127.0.0.1:5500`

---

## 🎮 How It Works

| Action | Result |
|--------|--------|
| Page loads | Rain falls, sakura drifts, Tokyo skyline glows |
| Tap intro screen | Cinematic fade → card reveals |
| Card appears | Music fades in over 2.5 seconds |
| Hover kanji (桜 愛 力…) | Characters glow sakura pink |
| Click 🎵 button | Pause music |
| Click 🔇 button | Resume music |

---

## 🎨 Customisation

| What | Where |
|------|-------|
| Recipient name / message | `index.html` — `.card-msg` and `.sig-love` |
| Japanese text | `index.html` — `.jp-msg-text`, `.header-jp`, haiku |
| Colour palette | `css/style.css` — `:root` variables |
| Rain intensity | `js/rain.js` — change `120` (drops) or `14` (drips) |
| Sakura count | `js/petals.js` — change `22` in the loop |
| Music volume | `js/music.js` — `fadeVol(0, 0.50, 2500)` → change `0.50` |

---

## 🌐 Sharing Online (Free)

### Netlify Drop (30 seconds, no account needed)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `tokyo-card/` folder onto the page
3. Get a shareable link instantly

### GitHub Pages
1. Push folder to a public GitHub repo
2. Settings → Pages → Source: `main` branch
3. Live at `https://your-username.github.io/tokyo-card`

> ⚠️ **Note on the MP3**: The Sakamoto track is copyrighted.  
> For public hosting, use a royalty-free alternative from [pixabay.com/music](https://pixabay.com/music/).  
> For private sharing with family, Netlify links are fine.

---

## ❓ Troubleshooting

**Music doesn't play**
→ Make sure you're using Live Server, not opening `index.html` directly  
→ Check MP3 filename is exactly `merry-christmas-mr-lawrence.mp3`  
→ Open DevTools (`F12`) → Console for error messages

**Fonts look wrong**
→ You need an internet connection (Google Fonts CDN)  
→ Japanese characters require the `Noto Serif JP` font to load

**Backdrop blur not working**
→ Safari requires `-webkit-backdrop-filter` (already included in style.css)  
→ Firefox < 103 doesn't support backdrop-filter — card still looks good without it

**Petals not visible**
→ They appear from the very start, over the intro screen — they're there! 🌸
# martoko
