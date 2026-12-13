import { useState } from 'react';
import type { BatchQualityPoint } from '../engine/types';

interface BatchQualitySvgProps {
  batches: BatchQualityPoint[];
}

export function BatchQualitySvg({ batches }: BatchQualitySvgProps) {
  const [activeIdx, setActiveIdx] = useState(batches.length - 1);

  const width = 620;
  const height = 220;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (i: number) => padLeft + (i / Math.max(1, batches.length - 1)) * plotW;
  const getY = (pct: number) =>
    padTop + ((100 - Math.min(100, Math.max(65, pct))) / 35) * plotH;

  const points = batches.map((b, i) => `${getX(i)},${getY(b.schemaValidPct)}`).join(' ');
  const area = `M ${getX(0)},${padTop + plotH} ${batches
    .map((b, i) => `L ${getX(i)},${getY(b.schemaValidPct)}`)
    .join(' ')} L ${getX(batches.length - 1)},${padTop + plotH} Z`;

  const selected = batches[Math.min(activeIdx, batches.length - 1)];

  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Batch Schema Validity &amp; Throughput
          </h2>
          <p className="text-xs text-[#666666] dark:text-[#888888]">
            Progressive schema adherence across 6 production generation batches
          </p>
        </div>

        {selected && (
          <div className="flex items-center gap-3 rounded-md border border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#111111] px-3 py-1.5 font-mono text-xs tabular-nums">
            <span className="text-[#666666] dark:text-[#888888]">{selected.batch}</span>
            <span className="font-semibold text-[#0070F3]">
              Valid {selected.schemaValidPct.toFixed(1)}%
            </span>
            <span className="text-emerald-500">{selected.throughputPerHr}/hr</span>
          </div>
        )}
      </div>

      <div className="mt-4 w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full select-none">
          <defs>
            <linearGradient id="redoq-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0070F3" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0070F3" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {[65, 77, 89, 100].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  className="text-[#EAEAEA] dark:text-[#222222]"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#888888] font-mono text-[10px] tabular-nums"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          <path d={area} fill="url(#redoq-area)" />
          <polyline
            fill="none"
            stroke="#0070F3"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />

          {batches.map((b, idx) => {
            const cx = getX(idx);
            const cy = getY(b.schemaValidPct);
            const active = idx === activeIdx;
            return (
              <g
                key={b.batch}
                className="cursor-pointer"
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={active ? 6 : 4}
                  className={
                    active
                      ? 'fill-[#0070F3] stroke-[#FFFFFF] dark:stroke-[#000000]'
                      : 'fill-[#FFFFFF] dark:fill-[#0A0A0A] stroke-[#0070F3]'
                  }
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-[#888888] font-mono text-[10px]"
                >
                  {b.batch}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
