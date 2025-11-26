# 🚀 Quick Start Guide - Tarkov Hub

## First Time Setup

### 1. Verify Prerequisites
```bash
# Check Node.js (need 18+)
node --version

# Check pnpm
pnpm --version

# Check Rust
rustc --version
cargo --version
```

### 2. Install Dependencies
```bash
# Install all dependencies
pnpm install

# This will install:
# - React, TypeScript, Tailwind
# - Tauri, React Query, Zustand
# - Axios, React Router
# - All Rust dependencies automatically
```

### 3. Development

#### Start Development Server
```bash
# Start the Tauri app in development mode
pnpm dev

# Or run frontend only (without Tauri)
pnpm vite dev
```

The app will open automatically. Changes will hot-reload! 🔥

### 4. Building

#### Build Frontend Only
```bash
pnpm build
```

#### Build Complete App
```bash
pnpm tauri build
```

This will create installers in `src-tauri/target/release/bundle/`

---

## 📁 Project Overview

```
tarkov/
├── src/                    # React Frontend
│   ├── components/        # Reusable components
│   ├── pages/            # Main pages
│   ├── hooks/            # Custom hooks
│   ├── services/         # API services
│   ├── store/            # State management
│   ├── types/            # TypeScript types
│   ├── utils/            # Utilities
│   └── App.tsx           # Main component
│
├── src-tauri/             # Rust Backend
│   ├── src/
│   │   ├── main.rs      # Entry point
│   │   └── lib.rs       # Library code
│   ├── Cargo.toml       # Rust dependencies
│   └── tauri.conf.json  # Tauri config
│
└── DEVELOPMENT_PLAN.md    # Detailed roadmap
```

---

## 🎯 Next Steps

1. **Read the Development Plan**: Check `DEVELOPMENT_PLAN.md` for the full roadmap
2. **Phase 1 - API Integration**: Start with connecting to Tarkov.dev API
3. **Learn the Stack**: Familiarize yourself with:
   - React + TypeScript
   - Tailwind CSS
   - Tauri (Rust ↔ JavaScript bridge)
   - React Query (data fetching)
   - Zustand (state management)

---

## 🔧 Common Commands

```bash
# Development
pnpm dev                    # Start dev server
pnpm build                  # Build frontend
pnpm tauri dev             # Start Tauri in dev mode
pnpm tauri build           # Build for production

# Rust
cd src-tauri
cargo check                # Check Rust code
cargo build                # Build Rust backend
cargo fmt                  # Format Rust code
cargo clippy              # Lint Rust code

# Dependencies
pnpm add <package>         # Add frontend dependency
pnpm add -D <package>      # Add dev dependency
cargo add <crate>          # Add Rust dependency (from src-tauri/)
```

---

## 🐛 Troubleshooting

### "Command not found: pnpm"
```bash
npm install -g pnpm
```

### "Rust not found"
Install from: https://rustup.rs/

### Windows Build Issues
Make sure you have:
- Visual Studio Build Tools
- WebView2 Runtime (usually pre-installed on Win10/11)

### macOS Build Issues
```bash
xcode-select --install
```

### Linux Build Issues
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install libwebkit2gtk-4.0-dev \
    build-essential \
    curl \
    wget \
    file \
    libssl-dev \
    libgtk-3-dev \
    libayatana-appindicator3-dev \
    librsvg2-dev
```

---

## 📚 Useful Resources

- [Tauri Docs](https://tauri.app/)
- [React Docs](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Tarkov.dev API](https://tarkov.dev/api/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 💡 Tips

1. **Hot Reload**: Changes in `src/` will hot reload automatically
2. **Rust Changes**: Changes in `src-tauri/` require restarting `pnpm dev`
3. **Debug**: Use browser DevTools (Cmd/Ctrl + Shift + I) in the app
4. **Console**: Rust logs appear in your terminal
5. **Database**: Check `DEVELOPMENT_PLAN.md` for API integration details

---

## ✅ Verify Everything Works

```bash
# 1. Frontend builds successfully
pnpm build

# 2. Rust compiles successfully  
cd src-tauri && cargo check

# 3. Development mode works
pnpm dev
```

If all three work, you're ready to start developing! 🎉

---

## 🎮 What's Next?

Check the **Development Plan** (`DEVELOPMENT_PLAN.md`) to see:
- Complete feature roadmap
- Phase-by-phase breakdown
- API integration details
- Timeline estimates

**Current Phase**: Phase 0 Complete ✅  
**Next Phase**: Phase 1 - API Integration 🔄

---

Happy coding! If you have questions, check the docs or open an issue. 🚀
