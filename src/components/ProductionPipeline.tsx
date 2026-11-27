import React from 'react';
import { getProductionStageIndex, PRODUCTION_STAGES } from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { ProductionStageId } from '../types';

interface ProductionPipelineProps {
  currentStage: ProductionStageId;
  editable?: boolean;
  onChangeStage?: (nextStage: ProductionStageId) => void;
  compact?: boolean;
}

export const ProductionPipeline: React.FC<ProductionPipelineProps> = ({
  currentStage,
  editable = false,
  onChangeStage,
  compact = false,
}) => {
  const { t, formatNumber } = useI18n();
  const activeIdx = getProductionStageIndex(currentStage);
  const nextStage =
    activeIdx < PRODUCTION_STAGES.length - 1
      ? PRODUCTION_STAGES[activeIdx + 1]
      : null;

  return (
    <div className="bg-[#faf3e9] rounded-xl p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-[#855230]">
            precision_manufacturing
          </span>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-black">
            {t('pipeline.title')} ({formatNumber(activeIdx + 1)}/{formatNumber(PRODUCTION_STAGES.length)})
          </span>
        </div>

        <span className="font-mono text-xs font-bold text-[#855230]">
          {t(PRODUCTION_STAGES[activeIdx].titleKey)}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 rounded-full bg-[#e8e1d8] overflow-hidden">
        <div
          className="h-full bg-[#855230] rounded-full transition-all duration-300"
          style={{
            width: `${Math.round(((activeIdx + 1) / PRODUCTION_STAGES.length) * 100)}%`,
          }}
        />
      </div>

      {/* 9-Stage Grid */}
      <div className={`grid ${compact ? 'grid-cols-3 sm:grid-cols-9' : 'grid-cols-3 sm:grid-cols-5 lg:grid-cols-9'} gap-1.5`}>
        {PRODUCTION_STAGES.map((stage, idx) => {
          const isCompleted = idx < activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <button
              key={stage.id}
              type="button"
              disabled={!editable}
              onClick={() => editable && onChangeStage?.(stage.id)}
              title={t(stage.descKey)}
              className={`p-2 rounded-lg text-left transition-all flex flex-col gap-1 ${
                editable ? 'cursor-pointer hover:ring-1 hover:ring-[#855230]' : 'cursor-default'
              } ${
                isCurrent
                  ? 'bg-black text-white shadow-xs'
                  : isCompleted
                    ? 'bg-[#c8ead8]/65 text-[#012116]'
                    : 'bg-white/75 text-[#747878]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="material-symbols-outlined text-[15px]">
                  {isCompleted ? 'check_circle' : stage.icon}
                </span>
                <span className="font-mono text-[10px] font-bold tabular-nums">
                  {formatNumber(idx + 1)}
                </span>
              </div>
              <span className="text-[10px] font-semibold leading-tight line-clamp-2">
                {t(stage.titleKey)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
        <span className="text-[#444748]">
          {t(PRODUCTION_STAGES[activeIdx].descKey)}
        </span>
        {editable && nextStage && onChangeStage && (
          <button
            type="button"
            onClick={() => onChangeStage(nextStage.id)}
            className="px-3 py-1.5 rounded-lg bg-[#855230] hover:bg-[#693b1b] text-white font-mono text-[11px] font-semibold flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>{t('pipeline.advanceBtn')}</span>
            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
          </button>
        )}
      </div>
    </div>
  );
};
