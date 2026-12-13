import { describe, expect, it } from 'vitest';
import { REDOQ_TRACKS } from '../../data/redoqTracks';
import { evaluateRedoqGenAi } from '../redoqEngine';

describe('evaluateRedoqGenAi', () => {
  const track = REDOQ_TRACKS[0];

  it('produces 6 batch quality points and high schema adherence with JSON mode', () => {
    const summary = evaluateRedoqGenAi(track, track.defaultLevers);
    expect(summary.batches).toHaveLength(6);
    expect(summary.schemaAdherencePct).toBeGreaterThan(90);
    expect(summary.throughputPerHr).toBeGreaterThan(500);
  });

  it('boosts throughput and lowers cost when semantic cache is enabled', () => {
    const off = evaluateRedoqGenAi(track, {
      ...track.defaultLevers,
      semanticCacheEnabled: false,
    });
    const on = evaluateRedoqGenAi(track, {
      ...track.defaultLevers,
      semanticCacheEnabled: true,
    });
    expect(on.throughputPerHr).toBeGreaterThan(off.throughputPerHr);
    expect(on.costPer1kOutputsUsd).toBeLessThan(off.costPer1kOutputsUsd);
  });
});
