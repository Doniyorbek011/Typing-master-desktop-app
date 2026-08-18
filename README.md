# Typing Master ⌨️

An ultra-minimalist, high-performance desktop typing tutor inspired by TypingClub with a Dark OLED aesthetic (`#09090b`), real-time keyboard finger placement guides, 0ms input latency, and zero heavy framework overhead.

---

## ✨ Features

- **⚡ 0ms Input Latency**: Built with pure Vanilla JS and CSS for instant feedback and minimal RAM.
- **🖤 Dark OLED & Glassmorphism Design**: High-contrast, distraction-free aesthetic with smooth glowing accents and Inter / JetBrains Mono typography.
- **🎹 Interactive Virtual Keyboard**: Real-time tactile keypress animations with active target key highlighting.
- **🖐️ Dynamic Finger Placement Guide**: Visual and textual hints indicating exactly which finger to use for every keystroke.
- **🔊 Procedural Mechanical Sound Effects**: Low-latency synthesized mechanical switch audio feedback via Web Audio API (with instant mute toggle).
- **📚 15+ Progressive Lessons**: From home row anchor keys (`f j`) through full paragraphs and developer syntax.
- **📊 Real-time & End-of-Lesson Analytics**: Live WPM, Accuracy %, problem keys analysis, and 3-star mastery ratings.
- **💾 Local Persistence**: Automatically saves lesson progress, stars, and high scores to LocalStorage.

---

## 🚀 Running in Development

You can run `typing-master` with pure Node.js:

```powershell
# 1. Install dependencies
npm.cmd install

# 2. Start the desktop app in development
npm.cmd start
```

---

## 📦 Building the Standalone Single `.exe` File

With **electron-builder**, you can compile the entire application into a single portable `.exe` with just Node.js (no Rust, C++, or Visual Studio build tools required):

### Build Command:
```powershell
# Compile the standalone portable Windows executable
npm.cmd run build
```
*(or `npx.cmd electron-builder --win portable`)*

Once compilation finishes, your single standalone executable will be located in:
```
dist\typing-master.exe
```
This is a single `.exe` file that runs instantly on any Windows PC without installation and is ready to share via Telegram or USB drive.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| **`Esc`** | Restart current lesson / Close active modal |
| **`Tab`** | Quick restart lesson |
| **`F2`** | Toggle on-screen virtual keyboard visibility |
| **`Ctrl + O`** | Open / Close Lessons drawer |
| **`Enter` / `Space`** *(in summary)* | Proceed to next lesson |
| **`R`** *(in summary)* | Retry current lesson |
