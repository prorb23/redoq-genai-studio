import { RotateCcw, Sliders } from 'lucide-react';
import type { GenerativeLevers } from '../engine/types';

interface GenLeversPanelProps {
  levers: GenerativeLevers;
  onChange: (next: GenerativeLevers) => void;
  onReset: () => void;
}

export function GenLeversPanel({ levers, onChange, onReset }: GenLeversPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Generative System Levers
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="schema-strict" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Schema Strictness
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.schemaStrictnessPct}%
            </span>
          </div>
          <input
            id="schema-strict"
            type="range"
            min={60}
            max={100}
            step={1}
            value={levers.schemaStrictnessPct}
            onChange={(e) =>
              onChange({ ...levers, schemaStrictnessPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="ctx-win" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Context Window
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.contextWindowK}k tokens
            </span>
          </div>
          <input
            id="ctx-win"
            type="range"
            min={4}
            max={32}
            step={4}
            value={levers.contextWindowK}
            onChange={(e) =>
              onChange({ ...levers, contextWindowK: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="lora-epochs" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              LoRA Fine-Tune Epochs
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.loraFineTuneEpochs} epochs
            </span>
          </div>
          <input
            id="lora-epochs"
            type="range"
            min={1}
            max={8}
            step={1}
            value={levers.loraFineTuneEpochs}
            onChange={(e) =>
              onChange({ ...levers, loraFineTuneEpochs: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Constrained JSON Decoding
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Grammar-enforced structured outputs
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.structuredJsonMode}
              onChange={(e) =>
                onChange({ ...levers, structuredJsonMode: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Semantic Output Cache
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                +38% throughput &amp; lower inference cost
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.semanticCacheEnabled}
              onChange={(e) =>
                onChange({ ...levers, semanticCacheEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
