'use client';

import { useGame } from '@/context/GameContext';

const emotionConfig = {
  calm: { emoji: '😌', color: 'bg-green-500', textColor: 'text-green-400', label: 'Calm', labelHi: 'शांत' },
  confused: { emoji: '😕', color: 'bg-yellow-500', textColor: 'text-yellow-400', label: 'Confused', labelHi: 'भ्रमित' },
  scared: { emoji: '😰', color: 'bg-orange-500', textColor: 'text-orange-400', label: 'Scared', labelHi: 'डरा हुआ' },
  panicked: { emoji: '😱', color: 'bg-red-500', textColor: 'text-red-400', label: 'Panicked', labelHi: 'घबराया हुआ' },
};

export default function EmotionalBar() {
  const { state } = useGame();
  const isHindi = state.language !== 'en';
  const emotion = emotionConfig[state.emotionalState];

  return (
    <div className="bg-gray-800/80 rounded-xl p-3 border border-gray-700/50">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {isHindi ? 'आपकी भावनात्मक स्थिति' : 'Your Emotional State'}
        </span>
        <span className="text-xs text-gray-500">
          {isHindi ? 'स्कैम चरण' : 'Scam Stage'}: {state.scamStage}/5
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{emotion.emoji}</span>
        <span className={`text-sm font-bold ${emotion.textColor}`}>
          {isHindi ? emotion.labelHi : emotion.label}
        </span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-gray-700 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${emotion.color}`}
          style={{
            width: state.emotionalState === 'calm' ? '25%'
              : state.emotionalState === 'confused' ? '50%'
              : state.emotionalState === 'scared' ? '75%' : '100%'
          }}
        />
      </div>
      <p className="mt-1.5 text-[10px] text-gray-500 italic">
        {isHindi
          ? 'स्कैमर आपकी भावनाओं में हेरफेर करते हैं। शांत रहना सबसे अच्छा बचाव है।'
          : 'Scammers manipulate your emotions. Staying calm is your best defense.'}
      </p>
    </div>
  );
}
