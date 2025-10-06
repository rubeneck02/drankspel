# Drankspel 🥂

A fun and interactive drinking board game built with SvelteKit, designed specifically for mobile devices. Navigate through a grid-based board with various challenges, drinking rules, and mini-games that will keep everyone entertained!

**🎮 [Play the game here!](https://gob-taupe.vercel.app/)**

![Game demo](game-demo.gif)

## 🎮 What is Drankspel?

Drankspel (Dutch for "drinking game") is a mobile-first digital board game where players take turns rolling dice and moving across a game board filled with different challenges. Each square has unique rules ranging from simple drinking tasks to fun mini-games and strategic decisions.

## ✨ Features

- **📱 Mobile-First Design** - Optimized for smartphones and tablets
- **🔄 Progressive Web App (PWA)** - Install on your device for offline play
- **🎲 Interactive board game** with 32 unique squares
- **🎯 Multiple challenge types**: Drinking tasks, mini-games, strategic moves
- **📊 Player progression tracking** with finish order
- **💾 Game state persistence** - Your progress is saved automatically
- **🎨 Dark theme UI** with smooth animations
- **⚡ Fast and responsive** - Built with modern web technologies

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repo-url>
cd drankspel
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### 📱 Installing as PWA

For the best mobile experience, you can install Drankspel as a Progressive Web App:

1. **On Mobile (Chrome/Safari)**:
   - Open the game in your mobile browser
   - Tap the "Share" or "Menu" button
   - Select "Add to Home Screen"
   - The app will now work like a native app, even offline!

2. **On Desktop (Chrome/Edge)**:
   - Look for the install icon in the address bar
   - Click "Install" to add it to your apps

## 🎯 How to Play

1. **Setup**: Add players at the start screen
2. **Game Flow**:
   - Players take turns rolling the dice
   - Move your piece based on the dice roll
   - Land on squares with different challenges:
     - 🥃 **Drinking challenges** - Follow the drinking rules
     - 🎲 **Special squares** - Go back to start, change dice, etc.
     - 🏁 **Finish line** - First to reach the end wins!
3. **Objective**: Be the first player to reach the finish square (position 32)

## 🎲 Game Rules & Squares

The board contains various types of squares:

- **Drinking Challenges**: Drink specific amounts or follow social drinking rules
- **Movement Modifiers**: Go back to start, move backward, or change dice behavior
- **Mini-Games**: Interactive challenges like rock-paper-scissors or coin flips
- **Special Rules**: Phone counting, relationship status challenges, and more

## 💾 Game State

Your game progress is automatically saved to your browser's local storage. You can:
- Close and reopen the game without losing progress
- Start a new game by using the "Nieuw Spel" (New Game) button when the game ends

## 🛠️ Tech Stack

- **Framework**: SvelteKit
- **Build Tool**: Vite
- **Styling**: CSS with CSS custom properties
- **State Management**: Svelte stores with localStorage persistence
- **Animations**: Svelte transitions

## 🎨 Customization

The game includes a comprehensive set of icons and styling. You can customize:
- Player icons and colors
- Game board layout (defined in `Board.svelte`)
- Challenge text and rules
- UI colors and themes

## 📱 Browser Support

Works on all modern browsers that support:
- ES2020 features
- CSS Grid and Flexbox
- LocalStorage API

## 📄 License

This project is available for personal and non-commercial use only. 

**For commercial use, licensing, or business inquiries, please contact:**
- GitHub: [@rubeneck02](https://github.com/rubeneck02)

All rights reserved. You may use, modify, and distribute this software for personal, educational, or non-commercial purposes. Commercial use requires explicit permission.

See the [LICENSE](LICENSE) file for full legal terms.

---

**⚠️ Important**: This is a drinking game intended for adults 21+ (or legal drinking age in your jurisdiction). Please drink responsibly and know your limits. Never drink and drive.
