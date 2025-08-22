# 🦸 Avengers Universe - Official Movie Site

![Avengers Logo](./klipartz.com.png)

## 📖 Overview
**Avengers Universe** is a fan-made interactive website that brings the **Marvel Cinematic Universe** experience to life. It features dynamic hero sections, character grids, movie timelines, background music, and interactive modals — all built with **React (via CDN)** and **TailwindCSS**.

The site preloads assets smoothly with a custom **loading screen** (“Assembling Heroes…”) to prevent black screens and ensure a cinematic experience.

---

## 🚀 Features
- ⚡ **React + TailwindCSS** for fast, responsive UI (via CDN)
- 🎬 **Hero section with cinematic backgrounds**
- 🦸 **Character Grid** showcasing Avengers
- 🎞️ **Movie Timeline & Details** with modals
- 📰 **News & Updates Section**
- 🎶 **Background Music Integration**
- ⏳ **Custom Loader with Progress Bar** (“Assembling Heroes…”)

---

## 🛠️ Tech Stack
- **Frontend**: React (via CDN), ReactDOM, Babel (in-browser JSX compilation)
- **Styling**: TailwindCSS, Font Awesome
- **UI Components**: Custom React components (`Hero`, `MovieGrid`, `CharacterGrid`, `Timeline`, `NewsSection`, `FAQ`, `Footer`)
- **Assets Preloading**: Optimized with fallback timers in `app.js`

---

## 📂 Project Structure
```
├── index.html        # Entry point with React, Tailwind, and component imports
├── app.js            # Main React App with custom loader & UI rendering
├── components/       # React components (Navbar, Hero, Modals, Grids, etc.)
├── utils/            # Data files (movie info, character data, etc.)
├── styles/           # Global & animations CSS
└── klipartz.com.png  # Avengers logo used as favicon/logo
```

---

## 📦 How to Run Locally
This project does **not** require Node.js or build tools.  
You can run it directly in the browser:

1. Clone or download this repository  
   ```bash
   git clone https://github.com/AmanMishra107/Marvel-Fan-Page.git
   ```

2. Open the folder and double-click **`index.html`**  

3. The site will run instantly 🎉

---

## 🌐 Live Demo
🔗 [View Live](https://marvel-fan-page-fawn.vercel.app/)

---

## 🤝 Contributing
Contributions are welcome! Feel free to fork the repo and submit a PR with improvements.

---

## ⚠️ Disclaimer
This project is a **fan-made site** inspired by Marvel’s Avengers. It is for educational and entertainment purposes only and is **not affiliated with Marvel or Disney**.
