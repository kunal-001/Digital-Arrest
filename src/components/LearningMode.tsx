'use client';

import { useGame } from '@/context/GameContext';
import { DialogueStep } from '@/types';

export default function LearningMode({ step }: { step: DialogueStep }) {
  const { state } = useGame();
  const isHindi = state.language !== 'en';

  if (!step) return null;

  const tipText = isHindi && step.learningTipHi ? step.learningTipHi : step.learningTip;
  if (!tipText) return null;

  return (
    <div className="bg-emerald-900/40 rounded-xl p-3 sm:p-4 border border-emerald-600/30">
      <h3 className="text-xs sm:text-sm font-bold text-emerald-400 mb-2 flex items-center gap-2">
        <span className="text-base">💡</span>
        {isHindi ? 'यह स्कैम क्यों है?' : 'Why is this a scam?'}
      </h3>
      <div className="space-y-3">
        <div>
          <p className="text-xs font-semibold text-emerald-300 mb-1">
            {isHindi ? 'क्या हुआ' : 'What Happened'}:
          </p>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {tipText}
          </p>
        </div>
      </div>
    </div>
  );
}
