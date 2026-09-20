import React, { useState } from 'react';
import { Film, Sparkles, Download, Check, RefreshCw } from 'lucide-react';
import { MediaManifest } from '../types';

export const MediaManifests: React.FC = () => {
  const [manifestType, setManifestType] = useState<'60Min-Lie' | '18Min-Apex'>('60Min-Lie');
  const [promptTitle, setPromptTitle] = useState('Super-Puff-The-60Min-Lie');
  const [loading, setLoading] = useState(false);
  const [manifest, setManifest] = useState<MediaManifest>({
    manifest_title: 'Super-Puff-The-60Min-Lie',
    version: '2.6.6',
    project: 'the fluid motion of the future',
    created_at: new Date().toISOString(),
    tracks: [
      { id: 'm1', title: 'Port Waikato P-Dub Dawn Overture', duration: '18m', cue: '[Audio Cue: Ambient sub-bass synth]' },
      { id: 'm2', title: 'Dragon 9 Protocol Core Iteration', duration: '54m', cue: '[Visual Cue: Motion graphic showing 54-minute clock]' },
      { id: 'm3', title: 'FluidmotionTV Broadcast Apex', duration: '32m', cue: '[Audio Cue: Binaural frequency sweep]' }
    ]
  });
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-manifest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ manifestType, promptTitle })
      });
      const data = await response.json();
      setManifest(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(manifest, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Media Production // Super Puff Pipelines</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <Film className="w-6 h-6" /> THEATRICAL & APEX MEDIA MANIFESTS
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setManifestType('60Min-Lie');
              setPromptTitle('Super-Puff-The-60Min-Lie');
            }}
            className={`px-3 py-1 text-xs font-bold border uppercase transition-all ${
              manifestType === '60Min-Lie' ? 'bg-[#FFBF00] text-black border-[#FFBF00]' : 'bg-black text-[#FFBF00] border-[#FFBF00]/40'
            }`}
          >
            60Min-Lie Manifest
          </button>
          <button
            onClick={() => {
              setManifestType('18Min-Apex');
              setPromptTitle('Super-Puff-The-Initiation-18Min-Apex');
            }}
            className={`px-3 py-1 text-xs font-bold border uppercase transition-all ${
              manifestType === '18Min-Apex' ? 'bg-[#FFBF00] text-black border-[#FFBF00]' : 'bg-black text-[#FFBF00] border-[#FFBF00]/40'
            }`}
          >
            18Min-Apex Manifest
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-4">
          <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase border-b border-[#FFBF00]/30 pb-2">
            Manifest Configuration
          </div>

          <div className="space-y-4 font-['JetBrains_Mono',monospace] text-xs">
            <div>
              <label className="block text-[#FFBF00]/80 mb-2">Manifest Title:</label>
              <input
                type="text"
                value={promptTitle}
                onChange={e => setPromptTitle(e.target.value)}
                className="w-full bg-black border border-[#FFBF00]/40 p-2.5 text-[#FFBF00] outline-none focus:border-[#FFBF00]"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-[#FFBF00] text-black font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#FFBF00]/90 transition-all shadow-[0_0_15px_rgba(255,191,0,0.3)] disabled:opacity-50"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {loading ? 'Synthesizing Manifest...' : 'Generate Apex Manifest'}
            </button>
          </div>

          <div className="pt-4 border-t border-[#FFBF00]/20 text-[11px] text-[#FFBF00]/70 font-['JetBrains_Mono',monospace]">
            Associated with Port Waikato (P-Dub) media pipeline infrastructure and ElevenLabs/Midjourney multi-language asset sync.
          </div>
        </div>

        {/* JSON Display */}
        <div className="lg:col-span-2 border border-[#FFBF00]/40 bg-black p-6 space-y-4 flex flex-col">
          <div className="flex justify-between items-center border-b border-[#FFBF00]/30 pb-2">
            <span className="text-xs tracking-widest text-[#FFBF00]/70 uppercase font-['JetBrains_Mono',monospace]">
              JSON Manifest Structure [{manifest.manifest_title}.json]
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-[#FFBF00] border border-[#FFBF00]/40 px-3 py-1 hover:bg-[#FFBF00]/10 font-['JetBrains_Mono',monospace]"
            >
              {copied ? <Check className="w-3 h-3" /> : <Download className="w-3 h-3" />}
              {copied ? 'Copied to Clipboard' : 'Export JSON'}
            </button>
          </div>

          <pre className="flex-1 bg-black p-4 border border-[#FFBF00]/20 text-[#FFBF00] font-['JetBrains_Mono',monospace] text-xs overflow-x-auto overflow-y-auto max-h-[420px] scrollbar-thin scrollbar-thumb-[#FFBF00]">
            {JSON.stringify(manifest, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};
