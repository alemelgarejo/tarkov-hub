# 📊 Project Information - Tarkov Hub

## Project Status: ✅ Setup Complete

**Version**: 0.1.0  
**Status**: Initial Development  
**Last Updated**: November 26, 2024

---

## 🎯 What is Tarkov Hub?

An all-in-one desktop application for Escape from Tarkov that centralizes:
- Items database with prices
- Quest tracking and guides
- Interactive maps
- Weapon builder
- Ammo charts
- Hideout planner
- Trader information

**Goal**: Replace the need to visit multiple wikis, websites, and videos.

---

## 🛠️ Technology Stack

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| Frontend Framework | React | 19.x | UI Components |
| Language | TypeScript | 5.8.x | Type Safety |
| Styling | Tailwind CSS | 4.x | Styling |
| Desktop Framework | Tauri | 2.x | Cross-platform Desktop |
| Backend Language | Rust | 1.88.x | Native Backend |
| State Management | Zustand | 5.x | Global State |
| Data Fetching | TanStack Query | 5.x | API Queries & Cache |
| HTTP Client (FE) | Axios | 1.x | API Requests |
| HTTP Client (BE) | Reqwest | 0.12.x | Rust HTTP |
| Routing | React Router | 7.x | Navigation |
| Build Tool | Vite | 7.x | Fast Builds |
| Package Manager | pnpm | 10.x | Fast, Efficient |

---

## �� Dependencies Summary

### Frontend Dependencies
```json
{
  "@tauri-apps/api": "^2",
  "@tauri-apps/plugin-opener": "^2",
  "@tanstack/react-query": "^5",
  "axios": "^1",
  "react": "^19",
  "react-dom": "^19",
  "react-router-dom": "^7",
  "zustand": "^5"
}
```

### Dev Dependencies
```json
{
  "@tauri-apps/cli": "^2",
  "@tailwindcss/postcss": "^4",
  "@types/react": "^19",
  "@types/react-dom": "^19",
  "@vitejs/plugin-react": "^4",
  "autoprefixer": "^10",
  "postcss": "^8",
  "tailwindcss": "^4",
  "typescript": "~5.8",
  "vite": "^7"
}
```

### Rust Dependencies (Cargo.toml)
```toml
[dependencies]
tauri = { version = "2", features = [] }
tauri-plugin-opener = "2"
serde = { version = "1", features = ["derive"] }
serde_json = "1"
reqwest = { version = "0.12", features = ["json"] }
tokio = { version = "1", features = ["full"] }
```

---

## 🎨 Project Structure

```
tarkov/
├── .vscode/                    # VSCode settings
│   ├── settings.json
│   └── extensions.json
├── src/                        # Frontend React App
│   ├── components/            # Reusable components (organized by feature)
│   ├── pages/                 # Main pages (Home, Items, Quests, etc.)
│   ├── hooks/                 # Custom React hooks
│   ├── services/              # API services and business logic
│   ├── store/                 # Zustand stores for global state
│   ├── types/                 # TypeScript type definitions
│   ├── utils/                 # Utility functions
│   ├── assets/                # Images, icons, etc.
│   ├── App.tsx                # Main App component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles + Tailwind
├── src-tauri/                  # Rust Backend
│   ├── src/
│   │   ├── main.rs           # Binary entry point
│   │   └── lib.rs            # Library code & Tauri commands
│   ├── icons/                 # App icons for all platforms
│   ├── capabilities/          # Tauri permission configs
│   ├── Cargo.toml            # Rust dependencies
│   ├── Cargo.lock            # Locked versions
│   ├── tauri.conf.json       # Tauri configuration
│   └── build.rs              # Build script
├── public/                     # Static assets
├── dist/                       # Build output (generated)
├── node_modules/              # Node dependencies (generated)
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── CONTRIBUTING.md            # Contribution guidelines
├── DEVELOPMENT_PLAN.md        # Detailed development roadmap ⭐
├── QUICK_START.md             # Quick start guide
├── PROJECT_INFO.md            # This file
├── README.md                  # Main documentation
├── package.json               # Node dependencies
├── pnpm-lock.yaml            # pnpm lock file
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.js        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
├── tsconfig.node.json        # TypeScript config for Node
└── vite.config.ts            # Vite configuration
```

---

## 📋 Setup Checklist

- [x] Project initialized with Tauri + React
- [x] TypeScript configured
- [x] Tailwind CSS installed and configured
- [x] pnpm as package manager
- [x] Project structure created
- [x] Base dependencies installed (React Query, Zustand, Axios, React Router)
- [x] Rust dependencies added (reqwest, tokio)
- [x] Initial UI design implemented
- [x] Build system verified (frontend and backend compile)
- [x] Documentation created
- [x] README files for all source folders
- [x] VSCode settings configured
- [x] Git ignore configured
- [x] Environment variables template created

---

## 🚀 Development Phases

### Phase 0: Initial Setup ✅ COMPLETE
Project scaffolding, dependencies, structure, and documentation.

### Phase 1: API Integration 🔄 NEXT
- Connect to Tarkov.dev GraphQL API
- Setup data layer with React Query
- Implement local caching
- Create Tauri commands for Rust ↔ Frontend communication

### Phase 2-8: Features
- Items System
- Quests System
- Interactive Maps
- Weapon Builder
- Ammo Charts
- Hideout Planner
- Trader Information

### Phase 9: Polish & Optimization
- Performance improvements
- UX enhancements
- Settings and configuration
- Offline mode

### Phase 10: Build & Distribution
- Create installers for Windows, macOS, Linux
- Setup auto-updates
- Documentation for users

**See `DEVELOPMENT_PLAN.md` for complete details.**

---

## 🌐 APIs to Integrate

### Primary API: Tarkov.dev
- **URL**: https://api.tarkov.dev/graphql
- **Type**: GraphQL
- **Documentation**: https://tarkov.dev/api/
- **Features**: Items, Prices, Quests, Maps, Traders, Crafts, Barters

### Backup APIs
- Tarkov-Tools API
- Tarkov-Market API
- Tarkov Wiki (for guides and additional info)

---

## 🎮 Target Platforms

| Platform | Status | Notes |
|----------|--------|-------|
| Windows 10/11 | ✅ Supported | Primary target, WebView2 built-in |
| macOS 11+ | ✅ Supported | Universal binary (Intel + Apple Silicon) |
| Linux | ✅ Supported | AppImage, .deb packages |

---

## 📊 Performance Targets

- App startup time: < 3 seconds
- Item search response: < 100ms
- Build size: < 50MB
- Memory usage: < 200MB idle
- Offline functionality: Full feature set after initial data download

---

## 🔐 Security Considerations

- No user authentication (local app only)
- API keys stored securely if needed
- Local data storage only
- No telemetry or tracking
- Tauri security features enabled

---

## 🧪 Testing Strategy

- Manual testing during development
- Browser DevTools for frontend debugging
- Rust println! debugging for backend
- Test on all target platforms before releases
- Community beta testing

---

## 📝 Key Files to Know

| File | Purpose |
|------|---------|
| `DEVELOPMENT_PLAN.md` | Complete roadmap and features list |
| `QUICK_START.md` | How to get started developing |
| `README.md` | Project overview and documentation |
| `CONTRIBUTING.md` | How to contribute |
| `src/App.tsx` | Main React component |
| `src-tauri/src/lib.rs` | Tauri commands and Rust logic |
| `src-tauri/tauri.conf.json` | App configuration |
| `package.json` | Frontend dependencies and scripts |
| `src-tauri/Cargo.toml` | Rust dependencies |

---

## 🔧 Useful Commands

```bash
# Development
pnpm dev                 # Start Tauri in dev mode
pnpm build              # Build frontend only

# Tauri Specific
pnpm tauri dev          # Alias for pnpm dev
pnpm tauri build        # Build production app
pnpm tauri info         # Show environment info

# Code Quality
cd src-tauri
cargo fmt               # Format Rust code
cargo clippy            # Lint Rust code
cargo check             # Quick compile check
```

---

## 📈 Project Metrics

- **Lines of Code**: ~300 (setup phase)
- **Dependencies**: 134 npm packages, 524 cargo crates
- **Estimated Completion**: 3-4 weeks active development
- **Target Users**: Tarkov players looking for centralized information

---

## 🎯 Success Criteria

- [x] Project builds successfully on macOS (dev machine)
- [ ] All main features implemented
- [ ] Builds on Windows 10/11
- [ ] Builds on Linux (Ubuntu/Debian)
- [ ] App size < 50MB
- [ ] Startup time < 3s
- [ ] Positive user feedback
- [ ] Works fully offline after data sync

---

## 🤝 Contributing

This is a personal project, but contributions are welcome! See `CONTRIBUTING.md`.

---

## 📜 License

MIT License - See LICENSE file

---

## 📞 Maintainer

**alemelgarejo**

---

## 🙏 Acknowledgments

- Battlestate Games for Escape from Tarkov
- Tarkov.dev for the excellent API
- Tauri team for the amazing framework
- Tarkov community for inspiration

---

**Generated**: November 26, 2024  
**Project Start Date**: November 26, 2024  
**Current Phase**: Phase 0 Complete, Starting Phase 1
