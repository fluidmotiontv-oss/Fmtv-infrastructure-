import React, { useState } from 'react';
import { BookOpen, Sparkles, Copy, Check, ShieldCheck, Lock, Unlock, Layers, FileText, CheckSquare, Square, AlertTriangle, Cpu, Terminal, Radio } from 'lucide-react';
import { ContentModule, EBookTier, EBookPackage } from '../types';

const INITIAL_MODULES: ContentModule[] = [
  {
    id: 'core_ebook',
    name: 'Dragon 9 Protocol Core Manual (PDF & EPUB)',
    description: 'Foundational text covering the 26.66h day structure, 54-minute hours, and temporal sovereignty.',
    category: 'core',
    isProprietary: false,
    included: true
  },
  {
    id: 'chrono_math',
    name: 'Mathematical Reallocation & Time Conversion Sheets',
    description: 'Exact conversion formulas between 1,440-minute Gregorian time and Dragon 9 chronometry.',
    category: 'technical',
    isProprietary: false,
    included: false
  },
  {
    id: 'media_cues',
    name: 'Audio/Visual Script Directives & Pacing Guidelines',
    description: 'Atmospheric audio cue brackets, ambient synthesizer pacing, and video production timing notes.',
    category: 'media',
    isProprietary: false,
    included: false
  },
  {
    id: 'comedy_rules',
    name: 'Stand-Up Comedy Localization Rulebook & Equivalence Engine',
    description: 'Humor equivalence algorithms, syllable budget rules (+/-15%), and last-word punchline placement guides.',
    category: 'media',
    isProprietary: true,
    included: false
  },
  {
    id: 'terminal_schematics',
    name: 'Sovereign Terminal UI Schematics (33, 3936, inv, lotus)',
    description: 'Amber-on-black instrumentation templates, layout coordinates, and monospace styling standards.',
    category: 'technical',
    isProprietary: true,
    included: false
  },
  {
    id: 'super_puff_manifests',
    name: 'Super Puff Apex Media Manifests (60Min-Lie & 18Min-Apex)',
    description: 'Complete production JSON timeline manifests for theatrical Port Waikato (P-Dub) broadcasts.',
    category: 'media',
    isProprietary: true,
    included: false
  },
  {
    id: 'gcp_sovereign_specs',
    name: 'GCP Sovereign Edge Mesh & Zero-Trust Cloud Specs',
    description: 'Full infrastructure dossiers, container ingress port bindings, and decentralized node sync protocols.',
    category: 'sovereign',
    isProprietary: true,
    included: false
  }
];

const TIERS: EBookTier[] = [
  {
    id: 'primer',
    name: 'Tier 1: Sovereign Primer',
    badge: 'READER EDITION',
    recommendedPrice: '$12.00 NZD',
    targetAudience: 'General readers, time philosophers, and independent thinkers.',
    ipBoundaryNote: 'Zero proprietary code or raw script binaries included. Safe for wide public syndication.',
    allowedModuleIds: ['core_ebook']
  },
  {
    id: 'practitioner',
    name: 'Tier 2: Chrono-Architect',
    badge: 'PRACTITIONER EDITION',
    recommendedPrice: '$28.00 NZD',
    targetAudience: 'Creative producers, digital artists, and workflow designers.',
    ipBoundaryNote: 'Includes mathematical formulas and media directives. Source code and raw manifests remain protected.',
    allowedModuleIds: ['core_ebook', 'chrono_math', 'media_cues']
  },
  {
    id: 'apex',
    name: 'Tier 3: Apex Syndicate',
    badge: 'SOVEREIGN ARCHITECT',
    recommendedPrice: '$89.00 NZD',
    targetAudience: 'Studio engineers, sovereign infrastructure builders, and enterprise media operators.',
    ipBoundaryNote: 'Comprehensive access with single-license IP governance. Gated distribution only.',
    allowedModuleIds: [
      'core_ebook',
      'chrono_math',
      'media_cues',
      'comedy_rules',
      'terminal_schematics',
      'super_puff_manifests',
      'gcp_sovereign_specs'
    ]
  }
];

export const PublishingSuite: React.FC = () => {
  const [selectedTierId, setSelectedTierId] = useState<'primer' | 'practitioner' | 'apex' | 'custom'>('primer');
  const [targetPlatform, setTargetPlatform] = useState<'Payhip' | 'Gumroad'>('Payhip');
  const [packageTitle, setPackageTitle] = useState('The Dragon 9 Protocol: Mastering Alternative Temporal Systems');
  const [price, setPrice] = useState('$12.00 NZD');
  const [modules, setModules] = useState<ContentModule[]>(INITIAL_MODULES);
  const [copied, setCopied] = useState(false);

  // Apply tier preset
  const handleSelectTier = (tierId: 'primer' | 'practitioner' | 'apex' | 'custom') => {
    setSelectedTierId(tierId);
    if (tierId === 'custom') return;

    const tier = TIERS.find(t => t.id === tierId);
    if (tier) {
      setPrice(tier.recommendedPrice);
      setModules(prev =>
        prev.map(mod => ({
          ...mod,
          included: tier.allowedModuleIds.includes(mod.id)
        }))
      );
    }
  };

  const toggleModule = (id: string) => {
    setSelectedTierId('custom');
    setModules(prev =>
      prev.map(mod => (mod.id === id ? { ...mod, included: !mod.included } : mod))
    );
  };

  const includedModuleList = modules.filter(m => m.included);
  const proprietaryCount = includedModuleList.filter(m => m.isProprietary).length;

  const currentTierObj = TIERS.find(t => t.id === selectedTierId);
  const tierName = selectedTierId === 'custom' ? 'Custom Modular Package' : currentTierObj?.name || 'Tiered Edition';

  const generateSalesCopy = () => {
    const deliverables = includedModuleList.map(m => `  • ${m.name}`).join('\n');
    const ipNotice = proprietaryCount > 0
      ? `\n🔒 INTELLECTUAL PROPERTY & ACCESS NOTICE:\nThis package includes ${proprietaryCount} proprietary framework module(s). Licensed strictly for single-creator sovereign deployment under the FluidmotionTV Sovereign Charter. Unauthorized public re-hosting or model extraction is prohibited.`
      : `\n📖 OPEN STUDY EDITION:\nContains foundational theory and conceptual guides for personal study. Core intellectual property (source terminal code and apex manifests) remains safely vaulted in the private FluidmotionTV archive.`;

    return `⚡ RECLAIM YOUR TEMPORAL SOVEREIGNTY // ${tierName.toUpperCase()}

Conventional chronometry restricts human potential to arbitrary industrial loops. The Dragon 9 Protocol reallocates the standard 1,440 minutes per day into a 26.66-hour day structure featuring 54-minute hours and two 18-minute intermissions.

WHAT IS INCLUDED IN THIS SPECIFIC TIER:
${deliverables}
${ipNotice}

Instant digital delivery via ${targetPlatform}. Authenticated and delivered directly from Port Waikato (P-Dub).`;
  };

  const eBook: EBookPackage = {
    title: packageTitle,
    subtitle: 'A Sovereign Guide to the 26.66-Hour Day, 54-Minute Hours, and the Fluid Motion of the Future',
    tierId: selectedTierId,
    tierName,
    targetPlatform,
    price,
    pitchSummary: `Scoped ${tierName} packaging tailored for controlled IP distribution across ${targetPlatform}. Includes ${includedModuleList.length} curated content set(s).`,
    includedModules: includedModuleList.map(m => m.name),
    chapters: [
      { number: 1, title: 'The 1,440-Minute Illusion', description: 'Deconstructing conventional chronometry and reclaiming time at Port Waikato (P-Dub).' },
      { number: 2, title: 'Anatomy of the 54-Minute Hour', description: 'Optimizing deep work intervals and cognitive pacing.' },
      { number: 3, title: 'The Midday and Midnight Intermissions', description: 'Harnessing the 18-minute restorative pauses for apex creative clarity.' },
      { number: 4, title: 'FluidmotionTV Pipeline Framework', description: 'Core principles of sovereign media architecture and temporal synchronization.' }
    ],
    ipProtectionSummary: proprietaryCount === 0
      ? 'Clean Public Release: 0 proprietary assets exposed.'
      : `Controlled IP Tier: Contains ${proprietaryCount} proprietary assets protected under single-node license.`,
    salesCopy: generateSalesCopy()
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(eBook, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="border border-[#FFBF00]/40 bg-black p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-[0_0_20px_rgba(255,191,0,0.15)]">
        <div>
          <div className="text-xs text-[#FFBF00]/60 tracking-widest uppercase">Digital Publishing // Tiered IP Access Control</div>
          <h2 className="text-2xl font-black font-['JetBrains_Mono',monospace] tracking-wider text-[#FFBF00] flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> PAYHIP & GUMROAD TIERED SUITE
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setTargetPlatform('Payhip')}
            className={`px-3 py-1 text-xs font-bold border uppercase transition-all ${
              targetPlatform === 'Payhip' ? 'bg-[#FFBF00] text-black border-[#FFBF00]' : 'bg-black text-[#FFBF00] border-[#FFBF00]/40'
            }`}
          >
            Payhip Package
          </button>
          <button
            onClick={() => setTargetPlatform('Gumroad')}
            className={`px-3 py-1 text-xs font-bold border uppercase transition-all ${
              targetPlatform === 'Gumroad' ? 'bg-[#FFBF00] text-black border-[#FFBF00]' : 'bg-black text-[#FFBF00] border-[#FFBF00]/40'
            }`}
          >
            Gumroad Package
          </button>
        </div>
      </div>

      {/* Tier Selection Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {TIERS.map(tier => {
          const isSelected = selectedTierId === tier.id;
          return (
            <button
              key={tier.id}
              onClick={() => handleSelectTier(tier.id)}
              className={`text-left p-4 border transition-all flex flex-col justify-between space-y-3 font-['JetBrains_Mono',monospace] ${
                isSelected
                  ? 'border-[#FFBF00] bg-[#FFBF00]/15 shadow-[0_0_15px_rgba(255,191,0,0.25)] ring-1 ring-[#FFBF00]'
                  : 'border-[#FFBF00]/30 bg-black hover:border-[#FFBF00]/60'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] tracking-widest text-[#FFBF00]/70 uppercase font-bold">{tier.badge}</span>
                  {isSelected ? <CheckSquare className="w-4 h-4 text-[#FFBF00]" /> : <Square className="w-4 h-4 text-[#FFBF00]/40" />}
                </div>
                <h3 className="text-sm font-bold text-white">{tier.name}</h3>
                <p className="text-[11px] text-[#FFBF00]/80 leading-tight">{tier.targetAudience}</p>
              </div>
              <div className="pt-2 border-t border-[#FFBF00]/20 flex items-center justify-between text-xs">
                <span className="text-[#FFBF00]/60">Rec. Price:</span>
                <span className="text-[#FFBF00] font-black">{tier.recommendedPrice}</span>
              </div>
            </button>
          );
        })}

        {/* Custom Mode Card */}
        <button
          onClick={() => setSelectedTierId('custom')}
          className={`text-left p-4 border transition-all flex flex-col justify-between space-y-3 font-['JetBrains_Mono',monospace] ${
            selectedTierId === 'custom'
              ? 'border-[#FFBF00] bg-[#FFBF00]/15 shadow-[0_0_15px_rgba(255,191,0,0.25)] ring-1 ring-[#FFBF00]'
              : 'border-[#FFBF00]/30 bg-black hover:border-[#FFBF00]/60'
          }`}
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-widest text-[#FFBF00]/70 uppercase font-bold">GRANULAR IP CONTROL</span>
              {selectedTierId === 'custom' ? <CheckSquare className="w-4 h-4 text-[#FFBF00]" /> : <Square className="w-4 h-4 text-[#FFBF00]/40" />}
            </div>
            <h3 className="text-sm font-bold text-white">Custom Selection</h3>
            <p className="text-[11px] text-[#FFBF00]/80 leading-tight">Hand-pick individual modules and safeguard core scripts.</p>
          </div>
          <div className="pt-2 border-t border-[#FFBF00]/20 flex items-center justify-between text-xs">
            <span className="text-[#FFBF00]/60">Modules active:</span>
            <span className="text-[#FFBF00] font-black">{includedModuleList.length} / {modules.length}</span>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Modular Content Sets Selector (IP Gatekeeper) */}
        <div className="lg:col-span-5 border border-[#FFBF00]/40 bg-black p-6 space-y-5 font-['JetBrains_Mono',monospace]">
          <div className="flex items-center justify-between border-b border-[#FFBF00]/30 pb-2">
            <span className="text-xs tracking-widest text-[#FFBF00]/70 uppercase flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#FFBF00]" /> Content Sets & IP Gatekeeper
            </span>
            <span className="text-[11px] text-[#FFBF00] bg-[#FFBF00]/10 px-2 py-0.5 border border-[#FFBF00]/30">
              {includedModuleList.length} Included
            </span>
          </div>

          <div className="space-y-2.5">
            {modules.map(mod => {
              const isIncluded = mod.included;
              return (
                <div
                  key={mod.id}
                  onClick={() => toggleModule(mod.id)}
                  className={`p-3 border cursor-pointer transition-all flex items-start gap-3 select-none ${
                    isIncluded
                      ? 'border-[#FFBF00] bg-[#FFBF00]/10 text-white'
                      : 'border-[#FFBF00]/20 bg-black/60 text-[#FFBF00]/50 hover:border-[#FFBF00]/40'
                  }`}
                >
                  <div className="mt-0.5">
                    {isIncluded ? <CheckSquare className="w-4 h-4 text-[#FFBF00]" /> : <Square className="w-4 h-4 text-[#FFBF00]/40" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{mod.name}</span>
                      {mod.isProprietary ? (
                        <span className="text-[9px] uppercase px-1.5 py-0.5 bg-red-950/80 text-red-400 border border-red-500/40 flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" /> Proprietary IP
                        </span>
                      ) : (
                        <span className="text-[9px] uppercase px-1.5 py-0.5 bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 flex items-center gap-1">
                          <Unlock className="w-2.5 h-2.5" /> Public Safe
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#FFBF00]/70 leading-normal">{mod.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pricing & Configuration */}
          <div className="pt-4 border-t border-[#FFBF00]/30 space-y-4 text-xs">
            <div>
              <label className="block text-[#FFBF00]/80 mb-1.5">Package Title:</label>
              <input
                type="text"
                value={packageTitle}
                onChange={e => setPackageTitle(e.target.value)}
                className="w-full bg-black border border-[#FFBF00]/40 p-2 text-[#FFBF00] outline-none focus:border-[#FFBF00]"
              />
            </div>

            <div>
              <label className="block text-[#FFBF00]/80 mb-1.5">Tier Price Tag ({targetPlatform}):</label>
              <input
                type="text"
                value={price}
                onChange={e => setPrice(e.target.value)}
                className="w-full bg-black border border-[#FFBF00]/40 p-2 text-[#FFBF00] outline-none focus:border-[#FFBF00]"
              />
            </div>

            <button
              onClick={handleCopy}
              className="w-full py-3 bg-[#FFBF00] text-black font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#FFBF00]/90 transition-all shadow-[0_0_15px_rgba(255,191,0,0.3)]"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied Tiered Package JSON' : 'Export Package JSON'}
            </button>
          </div>
        </div>

        {/* Right Column: Real-time Storefront & Sales Copy Preview */}
        <div className="lg:col-span-7 border border-[#FFBF00]/40 bg-black p-6 space-y-6 font-['JetBrains_Mono',monospace] flex flex-col justify-between">
          <div className="space-y-5">
            <div className="flex justify-between items-center border-b border-[#FFBF00]/30 pb-3">
              <div>
                <div className="text-xs text-[#FFBF00]/60 uppercase">
                  Platform: {eBook.targetPlatform} Storefront // {tierName}
                </div>
                <h3 className="text-lg font-bold text-white mt-0.5">{eBook.title}</h3>
              </div>
              <div className="text-lg font-black text-[#FFBF00] bg-[#FFBF00]/10 border border-[#FFBF00]/40 px-3 py-1">
                {eBook.price}
              </div>
            </div>

            {/* IP Safeguard Banner */}
            <div className={`p-3 border flex items-start gap-2.5 text-xs ${
              proprietaryCount > 0
                ? 'bg-amber-950/20 border-amber-500/50 text-amber-200'
                : 'bg-emerald-950/20 border-emerald-500/50 text-emerald-200'
            }`}>
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#FFBF00]" />
              <div>
                <span className="font-bold">{eBook.ipProtectionSummary}</span>
                <p className="text-[11px] opacity-80 mt-0.5">
                  {currentTierObj ? currentTierObj.ipBoundaryNote : 'Custom distribution boundaries configured by Tim.'}
                </p>
              </div>
            </div>

            {/* Deliverables Checklist */}
            <div className="space-y-2">
              <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase">
                Included Deliverable Assets ({includedModuleList.length}):
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {includedModuleList.map(mod => (
                  <div key={mod.id} className="p-2 border border-[#FFBF00]/20 bg-[#FFBF00]/5 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#FFBF00] shrink-0" />
                    <span className="text-[#FFBF00]/90 truncate">{mod.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Generated Sales Copy */}
            <div className="space-y-2">
              <div className="text-xs tracking-widest text-[#FFBF00]/70 uppercase">
                Generated High-Converting Sales Copy:
              </div>
              <div className="border border-[#FFBF00]/30 p-4 bg-black text-xs text-[#FFBF00]/90 whitespace-pre-line leading-relaxed max-h-56 overflow-y-auto scrollbar-thin scrollbar-thumb-[#FFBF00]">
                {eBook.salesCopy}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#FFBF00]/20 flex items-center justify-between text-[11px] text-[#FFBF00]/50">
            <span>FluidmotionTV Sovereign IP Dispatcher</span>
            <span>Port Waikato (P-Dub)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
