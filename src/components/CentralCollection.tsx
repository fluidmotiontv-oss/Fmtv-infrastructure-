import React, { useState } from 'react';
import { FolderSearch, Search, Terminal, Film, Shield, FileText, Sparkles } from 'lucide-react';
import { CentralFile } from '../types';

export const CentralCollection: React.FC = () => {
  const [query, setQuery] = useState('Dragon 9 temporal clock dashboard');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CentralFile[]>([
    {
      filename: 'fluid_motion_clock.html',
      module: 'Code & Terminal UIs (Code_Configs)',
      description: 'High-contrast amber-on-black terminal clock integrating Dragon 9 Protocol 54-minute hours.',
      snippet: '<div class="terminal-clock" style="background:#000; color:#FFBF00;">D9-H01:M01</div>',
      path: 'Central_Collection/Code_Configs/fluid_motion_clock.html'
    },
    {
      filename: 'Super-Puff-The-60Min-Lie-Manifest.json',
      module: 'Media Production & Super Puff Pipelines',
      description: 'Theatrical apex media manifest for Port Waikato (P-Dub) broadcast.',
      snippet: '{"protocol": "Dragon 9", "duration_hours": 26.66, "intermission_minutes": 18}',
      path: 'Central_Collection/Media_Production/Super-Puff-The-60Min-Lie-Manifest.json'
    },
    {
      filename: 'gcp_sovereign_grant_dossier.md',
      module: 'Sovereign Infrastructure',
      description: 'GCP partnership grant dossier and mobile thin-client architecture specifications.',
      snippet: '# GCP Grant Dossier\nTarget: Port Waikato sovereign node mesh expansion.',
      path: 'Central_Collection/Sovereign_Infrastructure/gcp_sovereign_grant_dossier.md'
    }
  ]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch('/api/query-central', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      const data = await response.json();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Workspace Manifest // Central Collection</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <FolderSearch className="w-6 h-6" /> 8,200+ LOCAL FILES DIRECTORY
          </h2>
        </div>
        <div className="text-xs text-[#FFBF00]/80 font-['JetBrains_Mono',monospace]">
          Modules: Code_Configs | Media_Production | Sovereign_Infra
        </div>
      </div>

      {/* Search Bar */}
      <div className="border border-[#FFBF00]/40 bg-black p-6">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-[#FFBF00]/60" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Query Central Collection (e.g., terminal UIs, Super Puff, GCP grant)..."
              className="w-full bg-black border border-[#FFBF00]/40 pl-10 pr-4 py-3 text-[#FFBF00] font-['JetBrains_Mono',monospace] text-xs focus:border-[#FFBF00] outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[#FFBF00] text-black font-bold font-['JetBrains_Mono',monospace] text-xs tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#FFBF00]/90 transition-all shadow-[0_0_15px_rgba(255,191,0,0.3)] disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" /> {loading ? 'Searching...' : 'Search Collection'}
          </button>
        </form>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((file, idx) => (
          <div key={idx} className="border border-[#FFBF00]/40 bg-black p-5 space-y-4 flex flex-col justify-between hover:border-[#FFBF00] transition-all shadow-[0_0_15px_rgba(255,191,0,0.1)]">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs text-[#FFBF00]/60 uppercase tracking-widest font-['JetBrains_Mono',monospace]">
                  {file.module}
                </div>
                <FileText className="w-4 h-4 text-[#FFBF00] shrink-0" />
              </div>

              <h3 className="text-base font-bold text-white font-['JetBrains_Mono',monospace]">
                {file.filename}
              </h3>

              <p className="text-xs text-[#FFBF00]/90 leading-relaxed font-['JetBrains_Mono',monospace]">
                {file.description}
              </p>

              <div className="bg-[#FFBF00]/5 border border-[#FFBF00]/20 p-2.5 font-['JetBrains_Mono',monospace] text-[11px] text-[#FFBF00] overflow-x-auto">
                <code>{file.snippet}</code>
              </div>
            </div>

            <div className="pt-3 border-t border-[#FFBF00]/20 text-[10px] text-[#FFBF00]/60 font-['JetBrains_Mono',monospace] truncate">
              Path: {file.path}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
