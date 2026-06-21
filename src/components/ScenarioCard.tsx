'use client';

import { useRouter } from 'next/navigation';
import { Scenario } from '@/types';
import { useGame } from '@/context/GameContext';

export default function ScenarioCard({ scenario }: { scenario: Scenario }) {
  const { state, dispatch } = useGame();
  const router = useRouter();
  const isHindi = state.language !== 'en';

  const difficultyColor = {
    easy: 'bg-green-600/30 text-green-400',
    medium: 'bg-yellow-600/30 text-yellow-400',
    hard: 'bg-red-600/30 text-red-400',
  };

  const difficultyLabel = {
    easy: isHindi ? 'आसान' : 'Easy',
    medium: isHindi ? 'मध्यम' : 'Medium',
    hard: isHindi ? 'कठिन' : 'Hard',
  };

  const title = isHindi ? scenario.titleHi : scenario.title;
  const desc = isHindi ? scenario.descriptionHi : scenario.description;

  const handleClick = () => {
    dispatch({ type: 'START_SCENARIO', payload: scenario.id });
    router.push(`/scenario/${scenario.id}`);
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full text-left bg-gradient-to-br ${scenario.color} rounded-xl sm:rounded-2xl p-4 sm:p-5 hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl border border-white/10 cursor-pointer`}
    >
      <div className="flex items-start justify-between mb-2 sm:mb-3">
        <span className="text-2xl sm:text-3xl">{scenario.icon}</span>
        <span className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor[scenario.difficulty]}`}>
          {difficultyLabel[scenario.difficulty]}
        </span>
      </div>
      <h3 className="text-sm sm:text-base font-bold text-white mb-1 line-clamp-1">{title}</h3>
      <p className="text-[11px] sm:text-xs text-white/70 leading-relaxed line-clamp-2">{desc}</p>
      <div className="mt-2 sm:mt-3 flex items-center gap-2">
        <span className="text-base">{scenario.persona.avatar}</span>
        <span className="text-[10px] sm:text-xs text-white/60">
          {isHindi ? scenario.persona.titleHi : scenario.persona.title}
        </span>
      </div>
    </button>
  );
}
