import type { RedoqTrack } from '../engine/types';

export const REDOQ_TRACKS: RedoqTrack[] = [
  {
    id: 'structured-content-gen',
    name: 'Structured Enterprise Content Generator',
    shortLabel: 'Content GenAI',
    stackBadge: 'Python · FastAPI · Pydantic · Fine-Tuned LLM',
    description:
      'Produces schema-valid product specs, SEO briefs, and multi-region catalog copy at scale.',
    baseQualityPct: 88.2,
    baseThroughputPerHr: 1450,
    defaultLevers: {
      schemaStrictnessPct: 92,
      contextWindowK: 16,
      loraFineTuneEpochs: 4,
      structuredJsonMode: true,
      semanticCacheEnabled: true,
    },
  },
  {
    id: 'erp-ops-copilot',
    name: 'Manufacturing & ERP Workflow Copilot',
    shortLabel: 'ERP Copilot',
    stackBadge: 'AWS · Docker · RAG · Tool Calling',
    description:
      'Generates automated shift reports, supplier PO summaries, and exception alerts inside custom ERPs.',
    baseQualityPct: 86.5,
    baseThroughputPerHr: 980,
    defaultLevers: {
      schemaStrictnessPct: 95,
      contextWindowK: 24,
      loraFineTuneEpochs: 5,
      structuredJsonMode: true,
      semanticCacheEnabled: true,
    },
  },
  {
    id: 'multilingual-uk-commerce',
    name: 'UK/MENA Omnichannel Commerce Copy AI',
    shortLabel: 'Global Commerce',
    stackBadge: 'Next.js · TypeScript · Brand Guardrails',
    description:
      'Localizes tone, VAT/currency rules, and brand guidelines across UK, UAE, and US storefronts.',
    baseQualityPct: 89.4,
    baseThroughputPerHr: 1680,
    defaultLevers: {
      schemaStrictnessPct: 90,
      contextWindowK: 12,
      loraFineTuneEpochs: 3,
      structuredJsonMode: true,
      semanticCacheEnabled: false,
    },
  },
];
