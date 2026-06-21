'use client';

import Link from 'next/link';
import { useGame } from '@/context/GameContext';
import ScamTimeline from './ScamTimeline';

const scoreColor = (score: number) => {
  if (score >= 76) return 'text-green-400';
  if (score >= 51) return 'text-yellow-400';
  if (score >= 31) return 'text-orange-400';
  return 'text-red-400';
};

const scoreBg = (score: number) => {
  if (score >= 76) return 'from-green-500/20 to-green-600/10';
  if (score >= 51) return 'from-yellow-500/20 to-yellow-600/10';
  if (score >= 31) return 'from-orange-500/20 to-orange-600/10';
  return 'from-red-500/20 to-red-600/10';
};

const scoreBorder = (score: number) => {
  if (score >= 76) return 'border-green-500/30';
  if (score >= 51) return 'border-yellow-500/30';
  if (score >= 31) return 'border-orange-500/30';
  return 'border-red-500/30';
};

export default function AwarenessScore() {
  const { state, getAwarenessScore, dispatch } = useGame();
  const isHindi = state.language !== 'en';
  const score = getAwarenessScore();

  if (!state.showScore) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
      <div className={`bg-gradient-to-b ${scoreBg(score.score)} rounded-2xl p-5 sm:p-8 border ${scoreBorder(score.score)}`}>
        <div className="text-center mb-6">
          <span className="text-4xl sm:text-5xl block mb-3">
            {score.score >= 76 ? '🎉' : score.score >= 51 ? '👍' : score.score >= 31 ? '💪' : '📚'}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">
            {isHindi ? 'आपका जागरूकता स्कोर' : 'Your Awareness Score'}
          </h2>
          <div className={`text-5xl sm:text-6xl font-black ${scoreColor(score.score)}`}>
            {score.score}
            <span className="text-2xl sm:text-3xl opacity-50">/100</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-5">
          <div className="bg-black/20 rounded-xl p-3 text-center">
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mb-0.5">
              {isHindi ? 'जागरूकता स्तर' : 'Awareness Level'}
            </p>
            <p className={`text-sm sm:text-base font-bold ${scoreColor(score.score)}`}>
              {isHindi
                ? score.awarenessLevel === 'Excellent' ? 'उत्कृष्ट'
                  : score.awarenessLevel === 'Good' ? 'अच्छा'
                  : score.awarenessLevel === 'Average' ? 'औसत' : 'सुधार आवश्यक'
                : score.awarenessLevel}
            </p>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center">
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mb-0.5">
              {isHindi ? 'स्कैम पहचान' : 'Scam Recognition'}
            </p>
            <p className={`text-sm sm:text-base font-bold ${scoreColor(score.score)}`}>
              {score.scamRecognition}
            </p>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center">
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mb-0.5">
              {isHindi ? 'निर्णय गुणवत्ता' : 'Decision Quality'}
            </p>
            <p className={`text-sm sm:text-base font-bold ${scoreColor(score.score)}`}>
              {score.decisionQuality}
            </p>
          </div>
          <div className="bg-black/20 rounded-xl p-3 text-center">
            <p className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider mb-0.5">
              {isHindi ? 'जोखिम स्तर' : 'Risk Level'}
            </p>
            <p className={`text-sm sm:text-base font-bold ${score.riskLevel === 'Low' ? 'text-green-400' : 'text-red-400'}`}>
              {isHindi
                ? score.riskLevel === 'Low' ? 'निम्न' : 'उच्च'
                : score.riskLevel}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5 text-center">
          <div>
            <p className="text-xs text-gray-400">
              {isHindi ? 'सही निर्णय' : 'Correct Decisions'}
            </p>
            <p className="text-xl sm:text-2xl font-bold text-green-400">
              {score.correctDecisions}/{score.totalSteps}
            </p>
          </div>
          <div className="w-px h-10 bg-gray-600/50" />
          <div>
            <p className="text-xs text-gray-400">
              {isHindi ? 'रेड फ्लैग पहचाने' : 'Red Flags Detected'}
            </p>
            <p className="text-xl sm:text-2xl font-bold text-yellow-400">
              {score.detectedRedFlags}/{score.totalRedFlags}
            </p>
          </div>
        </div>

        <div className="bg-black/20 rounded-xl p-3 sm:p-4 mb-5">
          <p className="text-xs font-semibold text-gray-400 mb-1">
            {isHindi ? 'व्यक्तिगत प्रतिक्रिया' : 'Personalized Feedback'}
          </p>
          <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
            {isHindi ? score.feedbackHi : score.feedback}
          </p>
        </div>

        <div className="bg-black/20 rounded-xl p-3 sm:p-4 mb-5">
          <p className="text-xs font-semibold text-gray-400 mb-2">
            {isHindi ? 'सुधार के टिप्स' : 'Improvement Tips'}
          </p>
          <ul className="space-y-1.5">
            {score.score < 76 && (
              <li className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                <span className="text-yellow-400 shrink-0">•</span>
                <span>{isHindi ? 'सभी सरकारी संपर्क आधिकारिक चैनलों के माध्यम से होते हैं, वीडियो कॉल से नहीं' : 'All government contact happens through official channels, not video calls'}</span>
              </li>
            )}
            {score.score < 51 && (
              <li className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
                <span className="text-yellow-400 shrink-0">•</span>
                <span>{isHindi ? 'वैध अधिकारी कभी फोन पर पैसे या OTP नहीं मांगते' : 'Legitimate authorities never ask for money or OTP over the phone'}</span>
              </li>
            )}
            <li className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
              <span className="text-green-400 shrink-0">•</span>
              <span>{isHindi ? 'हमेशा 1930 या cybercrime.gov.in के माध्यम से संदिग्ध कॉल की रिपोर्ट करें' : 'Always report suspicious calls through 1930 or cybercrime.gov.in'}</span>
            </li>
            <li className="text-xs sm:text-sm text-gray-300 flex items-start gap-2">
              <span className="text-green-400 shrink-0">•</span>
              <span>{isHindi ? 'यह जानकारी परिवार और दोस्तों के साथ साझा करें, विशेषकर वरिष्ठ नागरिकों के साथ' : 'Share this information with family and friends, especially senior citizens'}</span>
            </li>
          </ul>
        </div>

        <ScamTimeline />

        <div className="mt-5 space-y-2">
          <Link
            href="/"
            onClick={() => dispatch({ type: 'RESET' })}
            className="block w-full text-center px-4 py-2.5 sm:py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold transition-all"
          >
            {isHindi ? 'दूसरा परिदृश्य आज़माएं' : 'Try Another Scenario'}
          </Link>
          <Link
            href="/resources"
            className="block w-full text-center px-4 py-2.5 sm:py-3 rounded-xl bg-gray-700 hover:bg-gray-600 text-white text-sm sm:text-base font-semibold transition-all"
          >
            {isHindi ? 'साइबर सुरक्षा संसाधन देखें' : 'View Cyber Safety Resources'}
          </Link>
        </div>
      </div>
    </div>
  );
}
