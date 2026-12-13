import type {
  BatchQualityPoint,
  GenerativeLevers,
  RedoqSummary,
  RedoqTrack,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

export function evaluateRedoqGenAi(
  track: RedoqTrack,
  levers: GenerativeLevers,
): RedoqSummary {
  const strict = clamp(levers.schemaStrictnessPct, 60, 100);
  const ctx = clamp(levers.contextWindowK, 4, 32);
  const epochs = clamp(levers.loraFineTuneEpochs, 1, 8);

  const schemaAdherencePct = roundTo(
    clamp(strict * 0.65 + (levers.structuredJsonMode ? 32.5 : 18) + epochs * 0.4, 65, 99.8),
    1,
  );

  const contextQualityPct = roundTo(
    clamp(track.baseQualityPct + Math.log2(ctx) * 1.1 + epochs * 0.75 - 2.5, 72, 99.1),
    1,
  );

  const throughputPerHr = Math.round(
    clamp(
      track.baseThroughputPerHr *
        (levers.semanticCacheEnabled ? 1.38 : 1.0) *
        (1 - (ctx - 4) * 0.008),
      450,
      2800,
    ),
  );

  const costPer1kOutputsUsd = roundTo(
    clamp(4.2 + ctx * 0.09 - (levers.semanticCacheEnabled ? 1.35 : 0), 1.4, 9.5),
    2,
  );

  const batchNames = ['B-01', 'B-02', 'B-03', 'B-04', 'B-05', 'B-06'];
  const batches: BatchQualityPoint[] = batchNames.map((batch, i) => ({
    batch,
    schemaValidPct: roundTo(clamp(schemaAdherencePct - (5 - i) * 0.6, 65, 99.9), 1),
    throughputPerHr: Math.round(throughputPerHr * (0.88 + i * 0.025)),
  }));

  return {
    schemaAdherencePct,
    contextQualityPct,
    throughputPerHr,
    costPer1kOutputsUsd,
    batches,
  };
}
