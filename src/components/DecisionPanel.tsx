'use client';

import { useRef, useEffect } from 'react';
import { useGame } from '@/context/GameContext';
import { DialogueStep } from '@/types';

export default function DecisionPanel({ step }: { step: DialogueStep }) {
  const { state, dispatch } = useGame();
  const isHindi = state.language !== 'en';
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (panelRef.current) {
      panelRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [step.id]);

  if (!step || step.decisions.length === 0) return null;

  return (
    <div ref={panelRef} className="bg-gray-800/80 rounded-xl p-3 sm:p-4 border border-gray-700/50">
      <h3 className="text-xs sm:text-sm font-bold text-white mb-3 flex items-center gap-2">
        <span className="text-base">🤔</span>
        {isHindi ? 'आप क्या करेंगे?' : 'What would you do?'}
      </h3>
      <div className="space-y-2">
        {step.decisions.map((decision, index) => (
          <button
            key={decision.id}
            onClick={() => dispatch({ type: 'MAKE_DECISION', payload: { decision, step } })}
            className="w-full text-left p-3 sm:p-4 rounded-xl border-2 border-gray-600/50 bg-gray-700/30 hover:bg-gray-700/60 hover:border-blue-500/50 transition-all text-sm group"
          >
            <div className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-blue-600/30 text-blue-400 flex items-center justify-center text-xs font-bold group-hover:bg-blue-600/50 transition-all">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="text-gray-200 group-hover:text-white transition-all text-xs sm:text-sm leading-relaxed">
                {isHindi && decision.textHi ? decision.textHi : decision.text}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
