import React from 'react';
import { Shield, Server, Cloud, Cpu, CheckCircle2, HardDrive } from 'lucide-react';
import { SovereignDossier } from '../types';

export const SovereignInfra: React.FC = () => {
  const dossier: SovereignDossier = {
    grantName: 'GCP Sovereign Cloud & Edge Partnership Dossier',
    targetRegion: 'Port Waikato (P-Dub) & Auckland Edge Nodes',
    architectureType: 'Cloud-Native Mobile Thin-Client & Containerized Edge Mesh',
    status: 'Active Synchronization // Phase III',
    nodesCount: 9,
    specifications: [
      'Zero-Trust Container Ingress routing exclusively via Port 3000 Nginx reverse proxy',
      'Dragon 9 Protocol asynchronous background synchronization across distributed SQLite/Firestore nodes',
      'High-contrast terminal UI telemetry mirroring amber-on-black instrumentation standards (#000 background, #FFBF00 text)',
      'Low-latency ElevenLabs and Gemini AI proxy routes secured on server-side Express backend',
      'Encrypted local backup of Central_Collection (8,200+ decentralized files)'
    ]
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Sovereign Infrastructure // GCP Dossier</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <Shield className="w-6 h-6" /> SOVEREIGN CLOUD & EDGE ARCHITECTURE
          </h2>
        </div>
        <div className="text-xs text-[#FFBF00]/80 font-['JetBrains_Mono',monospace] bg-[#FFBF00]/10 border border-[#FFBF00]/40 px-3 py-1">
          STATUS: {dossier.status}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 border border-[#FFBF00]/40 bg-black p-6 space-y-6">
          <div className="border-b border-[#FFBF00]/30 pb-3">
            <span className="text-xs tracking-widest text-[#FFBF00]/60 uppercase">Grant & Partnership Dossier</span>
            <h3 className="text-xl font-bold text-white font-['JetBrains_Mono',monospace] mt-1">
              {dossier.grantName}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-['JetBrains_Mono',monospace] text-xs">
            <div className="border border-[#FFBF00]/30 p-4 bg-[#FFBF00]/5 space-y-2">
              <div className="text-[#FFBF00]/60 uppercase">Target Region</div>
              <div className="text-white font-bold">{dossier.targetRegion}</div>
            </div>
            <div className="border border-[#FFBF00]/30 p-4 bg-[#FFBF00]/5 space-y-2">
              <div className="text-[#FFBF00]/60 uppercase">Architecture Type</div>
              <div className="text-white font-bold">{dossier.architectureType}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase">Core Architectural Specifications:</div>
            <ul className="space-y-2 font-['JetBrains_Mono',monospace] text-xs">
              {dossier.specifications.map((spec, idx) => (
                <li key={idx} className="flex items-start gap-2 border-b border-[#FFBF00]/10 pb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FFBF00] shrink-0 mt-0.5" />
                  <span className="text-[#FFBF00]/90">{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Infrastructure Nodes Sidebar */}
        <div className="space-y-6">
          <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-4 font-['JetBrains_Mono',monospace]">
            <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase border-b border-[#FFBF00]/30 pb-2 flex items-center gap-2">
              <Server className="w-4 h-4 text-[#FFBF00]" /> Node Mesh Topology
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Active Edge Nodes:</span>
                <span className="text-white font-bold">{dossier.nodesCount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Primary Relay:</span>
                <span className="text-white font-bold">Port Waikato [P-Dub]</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Protocol Cipher:</span>
                <span className="text-white font-bold">AES-256-GCM</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Central Files:</span>
                <span className="text-white font-bold">8,200 Indexed</span>
              </div>
            </div>
          </div>

          <div className="border border-[#FFBF00]/40 bg-black p-6 space-y-3 font-['JetBrains_Mono',monospace]">
            <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-[#FFBF00]" /> Storage & Backup
            </div>
            <p className="text-xs text-[#FFBF00]/90 leading-relaxed">
              All Sovereign modules, Super Puff manifests, and Central_Collection repositories are redundantly backed up across decentralized cloud buckets with instant scale-to-zero GCP container deployment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
