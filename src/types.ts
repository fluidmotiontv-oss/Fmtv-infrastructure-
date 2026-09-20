export interface CentralFile {
  filename: string;
  module: string;
  description: string;
  snippet: string;
  path: string;
}

export interface LocalizedComedyItem {
  segment_id: string;
  target_language: string;
  source_text: string;
  localized_text: string;
  timing_markers: string;
  adaptation_notes: string;
}

export interface MediaManifest {
  manifest_title: string;
  version: string;
  project: string;
  created_at: string;
  tracks: Array<{
    id: string;
    title: string;
    duration: string;
    cue: string;
  }>;
}

export interface Dragon9Time {
  d9Hour: number;
  d9Minute: number;
  d9Second: number;
  isIntermission: boolean;
  intermissionType?: 'Midday' | 'Midnight';
  dayProgressPercent: number;
  formattedTime: string;
}

export interface ContentModule {
  id: string;
  name: string;
  description: string;
  category: 'core' | 'technical' | 'media' | 'sovereign';
  isProprietary: boolean;
  included: boolean;
}

export interface EBookTier {
  id: 'primer' | 'practitioner' | 'apex' | 'custom';
  name: string;
  badge: string;
  recommendedPrice: string;
  targetAudience: string;
  ipBoundaryNote: string;
  allowedModuleIds: string[];
}

export interface EBookPackage {
  title: string;
  subtitle: string;
  tierId: string;
  tierName: string;
  targetPlatform: 'Payhip' | 'Gumroad';
  price: string;
  pitchSummary: string;
  includedModules: string[];
  chapters: Array<{
    number: number;
    title: string;
    description: string;
  }>;
  ipProtectionSummary: string;
  salesCopy: string;
}

export interface SovereignDossier {
  grantName: string;
  targetRegion: string;
  architectureType: string;
  status: string;
  nodesCount: number;
  specifications: string[];
}
