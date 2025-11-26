import { useState } from "react";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "HOME", icon: "▣" },
    { id: "items", label: "ITEMS", icon: "📦" },
    { id: "quests", label: "QUESTS", icon: "▣" },
    { id: "maps", label: "MAPS", icon: "▣" },
    { id: "weapons", label: "WEAPONS", icon: "▣" },
    { id: "ammo", label: "AMMO", icon: "▣" },
    { id: "hideout", label: "HIDEOUT", icon: "▣" },
    { id: "traders", label: "TRADERS", icon: "▣" },
  ];

  const features = [
    {
      title: "ITEMS DATABASE",
      icon: "▣",
      description: "Complete inventory catalog with flea market prices, spawn locations, and quest requirements",
      status: "PLANNED"
    },
    {
      title: "QUEST TRACKER",
      icon: "▣",
      description: "Full mission tracking system with objectives, rewards, and trader loyalty progression",
      status: "PLANNED"
    },
    {
      title: "INTERACTIVE MAPS",
      icon: "▣",
      description: "Tactical maps with extraction points, loot spawns, and strategic positions marked",
      status: "PLANNED"
    },
    {
      title: "WEAPON BUILDER",
      icon: "▣",
      description: "Advanced weapon customization with real-time stats, recoil patterns, and mod compatibility",
      status: "PLANNED"
    },
    {
      title: "AMMUNITION CHART",
      icon: "▣",
      description: "Ballistics data including penetration values, damage stats, and armor effectiveness",
      status: "PLANNED"
    },
    {
      title: "HIDEOUT PLANNER",
      icon: "▣",
      description: "Resource management and upgrade planning with crafting recipes and production chains",
      status: "PLANNED"
    },
  ];

  return (
    <div className="min-h-screen bg-tarkov-bg-primary text-tarkov-text-primary font-condensed">
      {/* Noise Overlay */}
      <div className="fixed inset-0 bg-tarkov-noise opacity-10 pointer-events-none z-0"></div>
      
      <div className="relative z-10">
        {/* Header - Tarkov Style */}
        <header className="bg-tarkov-bg-secondary border-b-2 border-tarkov-accent-primary sticky top-0 z-50 shadow-tarkov-lg">
          <div className="container mx-auto px-12 py-6 max-w-7xl">
            <div className="flex items-center justify-between gap-8">
              {/* Logo Section */}
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-tarkov-accent-primary flex items-center justify-center font-tarkov text-tarkov-bg-primary text-2xl border-2 border-tarkov-bg-primary">
                  T
                </div>
                <div>
                  <h1 className="text-4xl font-tarkov tracking-wider text-tarkov-accent-tan tarkov-text-glow mb-2">
                    TARKOV HUB
                  </h1>
                  <p className="text-sm text-tarkov-text-secondary tracking-widest">
                    TACTICAL DATABASE SYSTEM
                  </p>
                </div>
              </div>

              {/* Status Indicators */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 px-5 py-3 bg-tarkov-bg-tertiary border border-tarkov-border">
                  <div className="w-2.5 h-2.5 bg-tarkov-status-success rounded-full animate-pulse"></div>
                  <span className="text-sm text-tarkov-text-secondary">ONLINE</span>
                </div>
                <button className="px-6 py-3 bg-tarkov-bg-tertiary border border-tarkov-border hover:border-tarkov-accent-primary hover:bg-tarkov-bg-hover transition-all text-tarkov-text-primary text-sm font-bold tracking-wider">
                  ⚙ SETTINGS
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation - Military Style Tabs */}
        <nav className="bg-tarkov-bg-secondary border-b border-tarkov-border shadow-tarkov-inner">
          <div className="container mx-auto px-12 max-w-7xl">
            <div className="flex gap-3 overflow-x-auto py-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-10 py-4 font-bold text-sm tracking-wider transition-all whitespace-nowrap border-2 ${
                    activeTab === tab.id
                      ? "bg-tarkov-accent-primary text-tarkov-bg-primary border-tarkov-accent-tan shadow-tarkov-glow"
                      : "bg-tarkov-bg-tertiary text-tarkov-text-secondary border-tarkov-border hover:border-tarkov-accent-secondary hover:text-tarkov-text-primary"
                  }`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="container mx-auto px-12 py-16 max-w-7xl">
          {activeTab === "home" && (
            <div className="space-y-16">
              {/* Hero Section */}
              <div className="border-2 border-tarkov-accent-primary bg-tarkov-bg-secondary p-12 shadow-tarkov-lg">
                <div className="border-l-4 border-tarkov-accent-tan pl-10">
                  <h2 className="text-6xl font-tarkov tracking-wider mb-6 text-tarkov-accent-tan tarkov-text-glow">
                    INTELLIGENCE CENTER
                  </h2>
                  <p className="text-tarkov-text-secondary text-2xl tracking-wide uppercase mb-8 leading-relaxed">
                    Centralized tactical information system for operators
                  </p>
                  <div className="mt-8 flex items-center gap-6 text-sm flex-wrap">
                    <span className="px-6 py-3 bg-tarkov-bg-primary border border-tarkov-status-warning text-tarkov-status-warning font-bold">
                      ⚠ VERSION 0.1.0 - ALPHA
                    </span>
                    <span className="text-tarkov-text-muted text-base">
                      CLASSIFICATION: UNCLASSIFIED
                    </span>
                  </div>
                </div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="bg-tarkov-bg-secondary border-2 border-tarkov-border hover:border-tarkov-accent-primary transition-all cursor-pointer group shadow-tarkov"
                  >
                    <div className="border-b-2 border-tarkov-border bg-tarkov-bg-tertiary px-6 py-4 flex items-center justify-between gap-4">
                      <span className="font-tarkov text-sm text-tarkov-accent-tan">{feature.icon} {feature.title}</span>
                      <span className="text-xs px-4 py-2 bg-tarkov-bg-primary text-tarkov-text-muted border border-tarkov-border whitespace-nowrap">
                        {feature.status}
                      </span>
                    </div>
                    <div className="p-8">
                      <p className="text-base text-tarkov-text-secondary leading-loose normal-case mb-6">
                        {feature.description}
                      </p>
                      <div className="pt-5 border-t border-tarkov-border">
                        <button className="text-sm text-tarkov-accent-primary hover:text-tarkov-accent-tan transition-colors font-bold">
                          → ACCESS MODULE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Status Banner */}
              <div className="border-2 border-tarkov-status-warning bg-tarkov-bg-secondary p-10 shadow-tarkov">
                <div className="flex items-start gap-8">
                  <div className="text-5xl text-tarkov-status-warning flex-shrink-0">⚠</div>
                  <div>
                    <h3 className="text-2xl font-bold text-tarkov-status-warning mb-4">
                      SYSTEM STATUS: DEVELOPMENT PHASE
                    </h3>
                    <p className="text-tarkov-text-secondary text-base normal-case leading-loose">
                      All modules are currently under development. Features will be deployed progressively according to operational timeline. 
                      Refer to development documentation for detailed deployment schedule.
                    </p>
                  </div>
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-tarkov-bg-secondary border border-tarkov-border p-8">
                  <div className="text-4xl font-tarkov text-tarkov-accent-primary mb-4">8</div>
                  <div className="text-base text-tarkov-text-secondary">MODULES PLANNED</div>
                </div>
                <div className="bg-tarkov-bg-secondary border border-tarkov-border p-8">
                  <div className="text-4xl font-tarkov text-tarkov-accent-primary mb-4">10</div>
                  <div className="text-base text-tarkov-text-secondary">DEVELOPMENT PHASES</div>
                </div>
                <div className="bg-tarkov-bg-secondary border border-tarkov-border p-8">
                  <div className="text-4xl font-tarkov text-tarkov-accent-primary mb-4">∞</div>
                  <div className="text-base text-tarkov-text-secondary">TACTICAL DATA POINTS</div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== "home" && (
            <div className="text-center py-32 border-2 border-tarkov-border bg-tarkov-bg-secondary mx-auto">
              <div className="px-16 py-12">
                <div className="text-8xl text-tarkov-accent-primary mb-12">▣</div>
                <h2 className="text-5xl font-tarkov tracking-wider mb-8 text-tarkov-accent-tan">
                  {activeTab.toUpperCase()} MODULE
                </h2>
                <p className="text-tarkov-text-secondary mb-12 text-xl leading-relaxed">
                  THIS MODULE IS CURRENTLY UNDER DEVELOPMENT
                </p>
                <div className="inline-block px-10 py-5 border-2 border-tarkov-status-warning bg-tarkov-bg-primary">
                  <span className="text-tarkov-status-warning font-bold text-base">⚠ STATUS: NOT DEPLOYED</span>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-tarkov-bg-secondary border-t-2 border-tarkov-accent-secondary mt-24">
          <div className="container mx-auto px-12 py-10 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <p className="text-tarkov-text-secondary text-base mb-3">
                  TARKOV HUB v0.1.0 // UNOFFICIAL INTELLIGENCE DATABASE
                </p>
                <p className="text-tarkov-text-muted text-sm">
                  NOT AFFILIATED WITH BATTLESTATE GAMES
                </p>
              </div>
              <div className="flex items-center gap-4 px-6 py-4 border border-tarkov-border bg-tarkov-bg-primary">
                <span className="text-sm text-tarkov-text-muted">POWERED BY</span>
                <span className="text-sm font-bold text-tarkov-accent-primary">TAURI + RUST</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;

