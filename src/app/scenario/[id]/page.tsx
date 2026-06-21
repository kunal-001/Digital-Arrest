'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useGame } from '@/context/GameContext';
import VideoCall from '@/components/VideoCall';
import AwarenessScore from '@/components/AwarenessScore';
import Link from 'next/link';

export default function ScenarioPage() {
  const params = useParams();
  const { state, dispatch } = useGame();
  const isHindi = state.language !== 'en';

  useEffect(() => {
    if (params.id && typeof params.id === 'string' && !state.currentScenario) {
      dispatch({ type: 'START_SCENARIO', payload: params.id });
    }
  }, [params.id, state.currentScenario, dispatch]);

  if (!state.currentScenario && !state.isCallActive) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] px-4">
        <div className="text-center">
          <p className="text-gray-400 mb-4 text-sm">
            {isHindi ? 'परिदृश्य नहीं मिला' : 'Scenario not found'}
          </p>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all"
          >
            {isHindi ? 'होम पर वापस जाएं' : 'Back to Home'}
          </Link>
        </div>
      </div>
    );
  }

  if (state.showScore) {
    return <AwarenessScore />;
  }

  return <VideoCall />;
}
