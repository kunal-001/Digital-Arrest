'use client';

import { useGame } from '@/context/GameContext';

const stageLabels = {
  en: ['Establishing Authority', 'Creating Fear', 'Isolating Victim', 'Demanding Money', 'Victim Response'],
  hi: ['अधिकार स्थापित करना', 'डर पैदा करना', 'पीड़ित को अलग करना', 'पैसे की मांग करना', 'पीड़ित की प्रतिक्रिया'],
};

export default function ScamTimeline() {
  const { state } = useGame();
  const isHindi = state.language !== 'en';
  const labels = isHindi ? stageLabels.hi : stageLabels.en;

  if (state.stepHistory.length === 0) return null;

  return (
    <div className="bg-gray-800/80 rounded-xl p-3 sm:p-4 border border-gray-700/50">
      <h3 className="text-xs sm:text-sm font-bold text-white mb-3 flex items-center gap-2">
        <span className="text-base">📋</span>
        {isHindi ? 'स्कैम टाइमलाइन' : 'Scam Timeline'}
      </h3>

      <div className="space-y-0">
        {state.stepHistory.map((step, index) => (
          <div key={index} className="relative pb-3 pl-5 sm:pl-6">
            {index < state.stepHistory.length - 1 && (
              <div className="absolute left-[9px] sm:left-[11px] top-3 bottom-0 w-0.5 bg-gray-600" />
            )}
            <div className="absolute left-0 top-1 w-[18px] sm:w-[22px] h-[18px] sm:h-[22px] rounded-full flex items-center justify-center text-[10px] sm:text-xs"
              style={{
                backgroundColor: step.wasCorrect ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)',
                border: `2px solid ${step.wasCorrect ? '#22c55e' : '#ef4444'}`,
                color: step.wasCorrect ? '#22c55e' : '#ef4444',
              }}
            >
              {step.wasCorrect ? '✓' : '✗'}
            </div>
            <div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-2">
                {step.officerMessage.substring(0, 100)}...
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[10px] font-medium ${step.wasCorrect ? 'text-green-400' : 'text-red-400'}`}>
                  {step.wasCorrect
                    ? (isHindi ? 'सही निर्णय' : 'Correct Decision')
                    : (isHindi ? 'गलत निर्णय' : 'Wrong Decision')}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-700/50">
        <p className="text-[10px] text-gray-500 mb-2">
          {isHindi ? 'स्कैम के चरण:' : 'Scam Stages:'}
        </p>
        <div className="grid grid-cols-5 gap-1">
          {labels.map((label, i) => (
            <div
              key={i}
              className={`text-[8px] sm:text-[10px] text-center p-1 rounded ${
                i + 1 <= state.scamStage
                  ? 'bg-red-600/30 text-red-300'
                  : 'bg-gray-700/30 text-gray-600'
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
