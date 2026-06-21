'use client';

import { useGame } from '@/context/GameContext';
import { DialogueStep } from '@/types';

export default function ScamAlertPanel({ currentStep }: { currentStep: DialogueStep | undefined }) {
  const { state } = useGame();
  const isHindi = state.language !== 'en';

  const currentFlags = currentStep?.redFlags || [];
  const currentFlagsHi = currentStep?.redFlagsHi || [];

  const displayFlags = currentStep
    ? (isHindi && currentFlagsHi.length > 0 ? currentFlagsHi : currentFlags)
    : [];

  return (
    <div className="bg-gray-800/80 rounded-xl border border-gray-700/50 p-3 sm:p-4">
      <h3 className="text-xs sm:text-sm font-bold text-white mb-3 flex items-center gap-2">
        <span className="text-base">🚨</span>
        {isHindi ? 'स्कैम अलर्ट डैशबोर्ड' : 'Scam Alert Dashboard'}
      </h3>

      {displayFlags.length > 0 ? (
        <div className="space-y-2">
          {displayFlags.map((flag, index) => (
            <div
              key={index}
              className="bg-red-900/30 border border-red-600/30 rounded-lg p-2.5 sm:p-3 animate-fadeIn"
            >
              <div className="flex items-start gap-2">
                <span className="shrink-0 text-base">🚩</span>
                <div>
                  <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider">
                    {isHindi ? 'रेड फ्लैग डिटेक्टेड' : 'Red Flag Detected'}
                  </span>
                  <p className="text-xs sm:text-sm text-gray-300 mt-0.5 leading-relaxed">
                    {flag}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-gray-700/30 rounded-lg p-3 sm:p-4 text-center">
          <p className="text-xs sm:text-sm text-gray-500">
            {isHindi
              ? 'अभी तक कोई रेड फ्लैग नहीं मिला। सतर्क रहें!'
              : 'No red flags detected yet. Stay alert!'}
          </p>
        </div>
      )}

      {state.detectedRedFlags.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-700/50">
          <p className="text-[10px] text-gray-500">
            {isHindi
              ? `कुल पहचाने गए रेड फ्लैग: ${state.detectedRedFlags.length}`
              : `Total red flags detected: ${state.detectedRedFlags.length}`}
          </p>
        </div>
      )}
    </div>
  );
}
