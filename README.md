# Paper Notepad

A lined paper notepad for your Windows desktop. Click anywhere on the page to write, and your text always snaps onto the blue lines.

![Paper Notepad icon](build/icon.png)

## Features

- **Write anywhere.** Click any spot on the page to start typing. The text sits right on the nearest line.
- **Drag notes around.** Press and drag a note to move it. It snaps to the lines, and can hop to the other page. While you're holding it, scroll the mouse wheel to make it bigger or smaller.
- **Quick delete.** Right-click a note and choose 🗑 Delete note, or grab a note and press Delete. Changed your mind? Click **Undo** or press Ctrl+Z.
- **Fills your screen.** The pages stretch edge to edge, with no wasted space.
- **One or two pages.** A full-screen window shows two pages side by side, and a half-screen window shows one.
- **Sizes that fit the lines.** Size 1 is one line tall, size 3 is three lines, up to one giant letter per page.
- **8 paper colors:** Yellow legal pad, White, Light blue, Pink, Mint, Lavender, Cream, Gray.
- **7 fonts, 5 ink colors, Bold and CAPS.**
- **Style just part of a note.** Select some words, then press **Ctrl+B** or click Bold to bold just them. Press **Caps Lock** or click CAPS for capitals, or pick a highlight color for just them.
- **Highlighter.** Turn on Highlight, then click a word or drag across words. Click again to erase.
- **Right-click the paper** for a quick style box: font, size, bold, caps, ink, highlight, Random and Shuffle.
- **🎲 Random.** Every new note gets a surprise font, color, bold, caps or highlight. You choose which.
- **Named pages and a page grid.** Click a page's name to rename it. ▦ shows all your pages.
- **Zoom.** Ctrl + mouse wheel, or Ctrl + / Ctrl −.
- **Auto-hide bar.** Optionally hide the top bar until you point at it.
- Notes save automatically and stay on your computer.

## Download

Go to the **[Releases](../../releases/latest)** page and download one of these:

| File | What it is |
|---|---|
| `Paper-Notepad-Setup-x.x.x.exe` | Installer. Adds Start menu and desktop shortcuts. |
| `Paper-Notepad-Portable-x.x.x.exe` | Single file you can run without installing. |

### "Windows protected your PC"?

This app isn't code-signed (signing certificates cost money), so Windows SmartScreen may warn you the first time. Click **More info**, then **Run anyway**.

## Where are my notes?

Notes are saved on your own computer in `%APPDATA%\Paper Notepad`. Uninstalling the app keeps them.

## Build it yourself

You need [Node.js](https://nodejs.org) (LTS).

```powershell
npm install
npm start          # run the app
npm run dist       # build the installer + portable exe into dist/
```

The whole notepad is one page: [`app/index.html`](app/index.html). [`main.js`](main.js) just opens it in a desktop window.

## License

[MIT](LICENSE). The bundled fonts (Caveat, Kalam, Patrick Hand, Indie Flower) are under the SIL Open Font License.
