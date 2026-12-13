export type RedoqTrackId = 'structured-content-gen' | 'erp-ops-copilot' | 'multilingual-uk-commerce';

export interface GenerativeLevers {
  schemaStrictnessPct: number; // 60 to 100
  contextWindowK: number; // 4 to 32
  loraFineTuneEpochs: number; // 1 to 8
  structuredJsonMode: boolean;
  semanticCacheEnabled: boolean;
}

export interface RedoqTrack {
  id: RedoqTrackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  baseQualityPct: number;
  baseThroughputPerHr: number;
  defaultLevers: GenerativeLevers;
}

export interface BatchQualityPoint {
  batch: string;
  schemaValidPct: number;
  throughputPerHr: number;
}

export interface RedoqSummary {
  schemaAdherencePct: number;
  contextQualityPct: number;
  throughputPerHr: number;
  costPer1kOutputsUsd: number;
  batches: BatchQualityPoint[];
}
