import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { TerminalDashboard } from './components/TerminalDashboard';
import { Dragon9Clock } from './components/Dragon9Clock';
import { ComedyLocalization } from './components/ComedyLocalization';
import { MediaManifests } from './components/MediaManifests';
import { CentralCollection } from './components/CentralCollection';
import { SovereignInfra } from './components/SovereignInfra';
import { PublishingSuite } from './components/PublishingSuite';
import { Radio, Terminal, Shield } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('terminal');

  return (
    <div className="min-h-screen bg-black text-[#FFBF00] font-['Courier_Prime',monospace] selection:bg-[#FFBF00] selection:text-black flex flex-col justify-between">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 py-6">
        {activeTab === 'terminal' && <TerminalDashboard />}
        {activeTab === 'dragon9' && <Dragon9Clock />}
        {activeTab === 'comedy' && <ComedyLocalization />}
        {activeTab === 'manifests' && <MediaManifests />}
        {activeTab === 'central' && <CentralCollection />}
        {activeTab === 'sovereign' && <SovereignInfra />}
        {activeTab === 'publishing' && <PublishingSuite />}
      </main>

      <footer className="border-t border-[#FFBF00]/30 bg-black py-4 px-6 text-center text-xs text-[#FFBF00]/60 font-['JetBrains_Mono',monospace]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div>FluidmotionTV // Port Waikato (P-Dub) — "the fluid motion of the future"</div>
          <div>Dragon 9 Protocol Active (26.66h day / 54-min hours / 18-min intermissions)</div>
          <div>8,200+ Central Files Synchronized</div>
        </div>
      </footer>
    </div>
  );
}
