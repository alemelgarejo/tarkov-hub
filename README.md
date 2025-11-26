# 🎮 Tarkov Hub

<div align="center">
  <h3>All-in-One Escape from Tarkov Information Center</h3>
  <p>Desktop application built with Tauri, React, TypeScript, and Rust</p>
  
  ![Version](https://img.shields.io/badge/version-0.1.0-blue)
  ![License](https://img.shields.io/badge/license-MIT-green)
  ![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey)
</div>

---

## 📋 About

**Tarkov Hub** is a comprehensive desktop application that centralizes all Escape from Tarkov information in one place. No more switching between wikis, websites, and videos - everything you need is right here.

### ✨ Features (Planned)

- 📦 **Items Database** - Complete catalog with prices, locations, and quest requirements
- 🎯 **Quest Tracker** - Track your progress through all trader quests with detailed guides
- 🗺️ **Interactive Maps** - Detailed maps with extractions, loot spots, and spawns
- 🔫 **Weapon Builder** - Build and customize weapons with real-time stats
- 💥 **Ammo Chart** - Compare ammunition stats and effectiveness
- 🏠 **Hideout Planner** - Plan upgrades and manage crafting recipes
- 💼 **Trader Information** - Complete trader data and loyalty level requirements
- 🌙 **Dark/Light Mode** - Beautiful UI with theme support
- 📴 **Offline Mode** - Works without internet after initial data download

---

## 🛠️ Tech Stack

- **Frontend**: React 19 + TypeScript + Tailwind CSS
- **Backend**: Rust (Tauri 2.x)
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios (Frontend) / Reqwest (Rust)
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Package Manager**: pnpm

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (`npm install -g pnpm`)
- Rust 1.70+ ([Install Rust](https://rustup.rs/))
- Platform-specific dependencies:
  - **Windows**: WebView2 (comes with Windows 10/11)
  - **macOS**: Xcode Command Line Tools
  - **Linux**: webkit2gtk, libayatana-appindicator3-dev, etc.

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd tarkov

# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Build for production
pnpm tauri build
```

---

## 📁 Project Structure

```
tarkov/
├── src/                    # Frontend React application
│   ├── components/        # Reusable React components
│   ├── pages/            # Main application pages
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services and business logic
│   ├── store/            # Global state management (Zustand)
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Main App component
│   └── main.tsx          # Application entry point
├── src-tauri/             # Rust backend
│   ├── src/              # Rust source code
│   ├── icons/            # Application icons
│   ├── Cargo.toml        # Rust dependencies
│   └── tauri.conf.json   # Tauri configuration
├── public/                # Static assets
└── package.json          # Node dependencies
```

---

## 🎯 Development Plan

Check out the complete development plan in [DEVELOPMENT_PLAN.md](./DEVELOPMENT_PLAN.md)

### Current Status

✅ **Phase 0: Initial Setup** - COMPLETED
- Project scaffolding with Tauri + React
- Tailwind CSS configuration
- TypeScript setup
- Base dependencies installed
- Project structure created
- Initial UI design implemented

🔄 **Phase 1: API Integration** - NEXT
- Connect to Tarkov.dev API
- Setup data layer
- Implement caching

---

## 📝 Available Scripts

```bash
# Development
pnpm dev              # Start development server with hot reload
pnpm build           # Build frontend for production

# Tauri Commands
pnpm tauri dev       # Run Tauri app in development mode
pnpm tauri build     # Build Tauri app for production

# Code Quality
pnpm lint            # Run ESLint (when configured)
pnpm type-check      # Run TypeScript type checking
```

---

## 🌐 APIs Used

- [Tarkov.dev GraphQL API](https://tarkov.dev/api/) - Primary data source
- [Tarkov-Tools API](https://tarkov-tools.com/) - Backup/supplementary data
- Community resources for maps and guides

---

## 🤝 Contributing

This is a personal project, but contributions, issues, and feature requests are welcome!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## ⚠️ Disclaimer

This is an **unofficial** fan-made application and is **not affiliated** with Battlestate Games or Escape from Tarkov. All game content and trademarks are property of their respective owners.

---

## 🎮 About Escape from Tarkov

Escape from Tarkov is a hardcore tactical first-person shooter developed by Battlestate Games. The game is set in the fictional Norvinsk region in northwestern Russia, where a war is taking place between two private military companies.

Learn more at [escapefromtarkov.com](https://www.escapefromtarkov.com/)

---

## 📞 Contact

Project by: alemelgarejo

---

<div align="center">
  <p>Made with ❤️ for the Tarkov community</p>
  <p>Happy raiding! 🎯</p>
</div>

