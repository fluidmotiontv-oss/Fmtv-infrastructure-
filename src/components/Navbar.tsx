import React from 'react';
import { Terminal, Clock, Film, Languages, FolderSearch, Shield, BookOpen, Radio } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'terminal', label: 'Terminal UIs', icon: Terminal },
    { id: 'dragon9', label: 'Dragon 9 Clock', icon: Clock },
    { id: 'comedy', label: 'Comedy Localization', icon: Languages },
    { id: 'manifests', label: 'Super Puff Manifests', icon: Film },
    { id: 'central', label: 'Central Collection', icon: FolderSearch },
    { id: 'sovereign', label: 'Sovereign Infra', icon: Shield },
    { id: 'publishing', label: 'E-Book & Storefront', icon: BookOpen },
  ];

  return (
    <header className="border-b border-[#FFBF00]/30 bg-black sticky top-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-black border-2 border-[#FFBF00] flex items-center justify-center shadow-[0_0_15px_rgba(255,191,0,0.3)]">
            <Radio className="w-6 h-6 text-[#FFBF00] animate-pulse" />
          </div>
          <div>
            <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase">FluidmotionTV // Port Waikato (P-Dub)</div>
            <h1 className="text-xl font-bold tracking-wider text-[#FFBF00] font-['JetBrains_Mono',monospace]">
              FLUID MOTION OF THE FUTURE
            </h1>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2 justify-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3 py-1.5 text-xs font-semibold tracking-wider transition-all border ${
                  isActive
                    ? 'bg-[#FFBF00] text-black border-[#FFBF00] shadow-[0_0_10px_rgba(255,191,0,0.5)]'
                    : 'bg-black text-[#FFBF00] border-[#FFBF00]/40 hover:border-[#FFBF00] hover:bg-[#FFBF00]/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
