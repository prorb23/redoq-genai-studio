import { CheckCircle2, DollarSign, Layers, Zap } from 'lucide-react';
import type { RedoqSummary } from '../engine/types';

interface RedoqKpiStripProps {
  summary: RedoqSummary;
}

export function RedoqKpiStrip({ summary }: RedoqKpiStripProps) {
  const cards = [
    {
      label: 'Schema Adherence',
      value: `${summary.schemaAdherencePct.toFixed(1)}%`,
      sub: 'Pydantic / JSON-Schema valid',
      icon: CheckCircle2,
      accent: summary.schemaAdherencePct >= 95 ? 'text-emerald-500' : 'text-[#0070F3]',
    },
    {
      label: 'Context Quality',
      value: `${summary.contextQualityPct.toFixed(1)}%`,
      sub: 'Fine-tuned domain eval',
      icon: Layers,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'Throughput',
      value: `${summary.throughputPerHr.toLocaleString()}/hr`,
      sub: 'Structured outputs / hr',
      icon: Zap,
      accent: 'text-emerald-500',
    },
    {
      label: 'Cost / 1k Outputs',
      value: `$${summary.costPer1kOutputsUsd.toFixed(2)}`,
      sub: 'Semantic cache optimized',
      icon: DollarSign,
      accent: 'text-[#0070F3]',
    },
  ];

  return (
    <section aria-label="RedoQ GenAI KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
