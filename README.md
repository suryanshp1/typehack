# TypeHack

![TypeHack Gameplay](./public/gameplay.webp)

<div align="center">
  <h3><strong>Can you hack the system?</strong></h3>
  <p>A fast-paced, cyberpunk-themed typing game built with React, Vite, and Zustand.</p>

  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
  [![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![React](https://img.shields.io/badge/react-%2320232a.svg?style=flat&logo=react&logoColor=%2361DAFB)](https://reactjs.org/)
</div>

---

## 🎮 Gameplay
Type the falling commands before they reach the bottom of the terminal. 
The faster and more accurately you type, the higher your Hacker Score!

* **4 Difficulty Tiers**: Auto-scales from `SLOW` to `INSANE` as you survive.
* **Hacker Ranks**: From `SCRIPT KIDDIE` all the way to `SYSADMIN` and `ZERO_DAY`.
* **Game Over**: You lose if 5 commands breach the terminal floor.

## ✨ Features
* **Cyberpunk Aesthetic**: CRT scanline overlays, matrix rain backgrounds, and text-glitching effects.
* **Audio Experience**: 100% synthesized `Web Audio API` sounds. No giant asset downloads — chords, buzzes, and alarms are generated locally.
* **Performance Optimized**: Sub-150KB final bundle footprint. Core engine leverages `requestAnimationFrame` and `React.memo` to lock frame rates precisely at 60fps.
* **Responsive**: Fully scalable UI for both massive desktop monitors and compact mobile screens.
* **Local Leaderboard**: Saves your scores, WPM, accuracy, and custom hacker alias directly to `localStorage`.

## 🛠 Tech Stack
* **Framework**: React 18, Vite
* **Language**: TypeScript
* **Styling**: TailwindCSS v4
* **State Management**: Zustand
* **Animations**: Framer Motion
* **Audio**: Native Web Audio API

## 🚀 Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/typehack.git
   cd typehack
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to check out the [issues page](../../issues). If you want to contribute, please read the [Contribution Guidelines](CONTRIBUTING.md).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🏆 Credits
Created by the open-source community. If you like the project, give it a star! ⭐️

## 📝 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
