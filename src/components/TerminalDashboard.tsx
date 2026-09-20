import React, { useState, useEffect } from 'react';
import { Terminal as TerminalIcon, Cpu, Zap, Activity, Play, RefreshCw, Command } from 'lucide-react';

export const TerminalDashboard: React.FC = () => {
  const [selectedDashboard, setSelectedDashboard] = useState<'33' | '3936' | 'inv' | 'lotus'>('33');
  const [commandInput, setCommandInput] = useState('');
  const [logs, setLogs] = useState<string[]>([
    'SYSTEM BOOT: FluidmotionTV Sovereign Node #09 initialized.',
    'TEMPORAL SYNC: Dragon 9 Protocol active (26.66h day structure).',
    'PORT WAIKATO (P-Dub): Radio relay operational at 99.4MHz.',
    'CENTRAL COLLECTION: 8,200 local files indexed successfully.',
    'Type "help" in the terminal console below for available sovereign commands.'
  ]);

  const [telemetry, setTelemetry] = useState({
    cpuLoad: 18.4,
    memoryUsed: '4.2 GB / 16 GB',
    activeNodes: 9,
    clockDrift: '+0.00012ms',
    temporalRatio: '1.2x Dragon-Standard'
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => ({
        ...prev,
        cpuLoad: +(15 + Math.random() * 8).toFixed(1),
        clockDrift: `+${(0.0001 + Math.random() * 0.00005).toFixed(5)}ms`
      }));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandInput.trim()) return;

    const cmd = commandInput.trim().toLowerCase();
    let response = `> ${commandInput}`;
    setLogs(prev => [...prev, response]);

    if (cmd === 'help') {
      setLogs(prev => [
        ...prev,
        'AVAILABLE COMMANDS:',
        '  status     - Display sovereign system health & node stats',
        '  dragon9    - Print current Dragon 9 temporal calculation',
        '  p-dub      - Port Waikato telemetry stream',
        '  manifest   - Load Super Puff apex theatrical manifest',
        '  clear      - Clear terminal console logs'
      ]);
    } else if (cmd === 'status') {
      setLogs(prev => [
        ...prev,
        `STATUS: OK | Nodes: ${telemetry.activeNodes} | CPU: ${telemetry.cpuLoad}% | Drift: ${telemetry.clockDrift}`
      ]);
    } else if (cmd === 'dragon9') {
      setLogs(prev => [
        ...prev,
        'DRAGON 9 PROTOCOL: 26.66-hour day | 54-min hours | 18-min intermissions active at 12:00 & 24:00.'
      ]);
    } else if (cmd === 'p-dub') {
      setLogs(prev => [
        ...prev,
        'PORT WAIKATO (P-Dub) RELAY: Coastal sovereign node clear. Tide incoming. 8,200 files synced.'
      ]);
    } else if (cmd === 'manifest') {
      setLogs(prev => [
        ...prev,
        'MANIFEST LOADED: Super-Puff-The-60Min-Lie-Manifest.json (Active).'
      ]);
    } else if (cmd === 'clear') {
      setLogs(['SYSTEM RESET. Ready for input.']);
    } else {
      setLogs(prev => [...prev, `Unknown command: "${commandInput}". Type "help" for instructions.`]);
    }

    setCommandInput('');
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header Banner */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Code_Configs // Terminal Instrumentation</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <TerminalIcon className="w-6 h-6" /> FLUID MOTION TERMINAL UIs
          </h2>
        </div>
        <div className="flex gap-2 flex-wrap">
          {(['33', '3936', 'inv', 'lotus'] as const).map(id => (
            <button
              key={id}
              onClick={() => setSelectedDashboard(id)}
              className={`px-3 py-1 text-xs font-bold border uppercase transition-all ${
                selectedDashboard === id
                  ? 'bg-[#FFBF00] text-black border-[#FFBF00]'
                  : 'bg-black text-[#FFBF00] border-[#FFBF00]/40 hover:border-[#FFBF00]'
              }`}
            >
              Dashboard [{id}.html]
            </button>
          ))}
        </div>
      </div>

      {/* Main Terminal Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Terminal Console & Live Display */}
        <div className="lg:col-span-2 border border-[#FFBF00]/40 bg-black p-4 flex flex-col h-[520px] shadow-[0_0_15px_rgba(255,191,0,0.1)]">
          <div className="flex items-center justify-between pb-3 border-b border-[#FFBF00]/30 mb-3 text-xs tracking-widest text-[#FFBF00]/80">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FFBF00] animate-ping"></span>
              SESSION: TIM@FLUIDMOTION-TV-P_DUB [{selectedDashboard}.html]
            </span>
            <span>ENCRYPTION: SECURE-Sovereign-RSA</span>
          </div>

          {/* Terminal Output Logs */}
          <div className="flex-1 overflow-y-auto space-y-2 font-['JetBrains_Mono',monospace] text-xs pr-2 scrollbar-thin scrollbar-thumb-[#FFBF00]">
            {logs.map((log, idx) => (
              <div key={idx} className="leading-relaxed">
                <span className="text-[#FFBF00]/50 mr-2">&gt;&gt;</span>
                <span className={log.startsWith('>') ? 'text-white font-bold' : 'text-[#FFBF00]'}>{log}</span>
              </div>
            ))}
          </div>

          {/* Command Prompt Form */}
          <form onSubmit={handleCommand} className="mt-3 pt-3 border-t border-[#FFBF00]/30 flex items-center gap-2">
            <span className="text-[#FFBF00] font-bold">&gt;</span>
            <input
              type="text"
              value={commandInput}
              onChange={e => setCommandInput(e.target.value)}
              placeholder="Type command (e.g., help, status, dragon9, p-dub)..."
              className="flex-1 bg-transparent border-none outline-none text-[#FFBF00] font-['JetBrains_Mono',monospace] text-xs placeholder-[#FFBF00]/30"
            />
            <button type="submit" className="px-3 py-1 bg-[#FFBF00] text-black text-xs font-bold hover:bg-[#FFBF00]/80">
              EXEC
            </button>
          </form>
        </div>

        {/* Right Col: Telemetry & Dashboard Meta */}
        <div className="space-y-6">
          <div className="border border-[#FFBF00]/40 bg-black p-4 space-y-4">
            <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase border-b border-[#FFBF00]/30 pb-2 flex items-center justify-between">
              <span>Sovereign Telemetry</span>
              <Activity className="w-4 h-4 text-[#FFBF00]" />
            </div>
            
            <div className="space-y-3 text-xs font-['JetBrains_Mono',monospace]">
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Active Node Location:</span>
                <span className="text-white font-bold">Port Waikato (P-Dub)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">CPU Load (Sovereign):</span>
                <span className="text-white font-bold">{telemetry.cpuLoad}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Memory Allocation:</span>
                <span className="text-white font-bold">{telemetry.memoryUsed}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Temporal Drift:</span>
                <span className="text-white font-bold">{telemetry.clockDrift}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#FFBF00]/70">Central Collection:</span>
                <span className="text-white font-bold">8,200 Files Indexed</span>
              </div>
            </div>
          </div>

          <div className="border border-[#FFBF00]/40 bg-black p-4 space-y-3">
            <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase border-b border-[#FFBF00]/30 pb-2">
              Active Dashboard Specification
            </div>
            <p className="text-xs leading-relaxed text-[#FFBF00]/90 font-['JetBrains_Mono',monospace]">
              {selectedDashboard === '33' && 'Dashboard 33.html: High-contrast amber spectral instrumentation grid designed for real-time media ingestion and timeline synchronization.'}
              {selectedDashboard === '3936' && 'Dashboard 3936.html: Sovereign metadata processor mapping Central_Collection assets across decentralized storage nodes.'}
              {selectedDashboard === 'inv' && 'Dashboard inv.html: Inventory ledger tracking theatrical props, hardware rigs, and GCP grant dossier milestones.'}
              {selectedDashboard === 'lotus' && 'Dashboard lotus_nexus.html: Sacred geometric temporal clock interface aligning the Dragon 9 Protocol with organic biorhythms.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
