'use client';

import { useState, useEffect, useRef } from 'react';
import { useGame } from '@/context/GameContext';
import { useSpeech } from '@/hooks/useSpeech';
import DecisionPanel from './DecisionPanel';
import ScamAlertPanel from './ScamAlertPanel';
import LearningMode from './LearningMode';
import EmotionalBar from './EmotionalBar';

export default function VideoCall() {
  const { state, dispatch, getCurrentStep, getCurrentScenario } = useGame();
  const { speak, stop, isSpeaking, isMuted, toggleMute } = useSpeech();
  const [showChat, setShowChat] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [showExplanation, setShowExplanation] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [shouldStartTyping, setShouldStartTyping] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const prevStepRef = useRef<string>('');
  const delayStartedRef = useRef(false);

  const scenario = getCurrentScenario();
  const currentStep = getCurrentStep();
  const isHindi = state.language !== 'en';

  if (!scenario || !currentStep) return null;

  const persona = scenario.persona;
  const step = currentStep;
  const officerMsg = isHindi && step.officerMessageHi ? step.officerMessageHi : step.officerMessage;
  const words = officerMsg.split(' ');
  const displayedMessage = words.slice(0, messageIndex).join(' ');
  const isTyping = messageIndex < words.length;
  const isOnDelay = state.isCallAnswered && !shouldStartTyping && messageIndex === 0;

  useEffect(() => {
    if (state.isCallActive && !state.isComplete) {
      timerRef.current = setInterval(() => {
        dispatch({ type: 'TICK_TIMER' });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.isCallActive, state.isComplete, dispatch]);

  useEffect(() => {
    setMessageIndex(0);
    setShowExplanation(false);
    setShouldStartTyping(delayStartedRef.current);
  }, [state.currentStepId]);

  useEffect(() => {
    if (state.isCallAnswered && !delayStartedRef.current) {
      delayStartedRef.current = true;
      setShouldStartTyping(false);
      const timer = setTimeout(() => setShouldStartTyping(true), 4500);
      return () => clearTimeout(timer);
    }
  }, [state.isCallAnswered]);

  useEffect(() => {
    delayStartedRef.current = false;
    setShouldStartTyping(false);
  }, [state.currentScenario?.id]);

  useEffect(() => {
    if (!currentStep?.officerMessage) return;
    if (!shouldStartTyping) return;
    const officerMsg = isHindi && currentStep.officerMessageHi ? currentStep.officerMessageHi : currentStep.officerMessage;
    const words = officerMsg.split(' ');
    if (messageIndex < words.length) {
      const timer = setTimeout(() => setMessageIndex(prev => prev + 1), 50);
      return () => clearTimeout(timer);
    }
  }, [messageIndex, currentStep, isHindi, shouldStartTyping]);

  useEffect(() => {
    if (!currentStep) return;
    if (!isTyping && currentStep.id !== prevStepRef.current) {
      prevStepRef.current = currentStep.id;
      const officerMsg = isHindi && currentStep.officerMessageHi ? currentStep.officerMessageHi : currentStep.officerMessage;
      speak(officerMsg, isHindi ? 'hi' : 'en');
    }
  }, [isTyping, currentStep, isHindi, speak]);

  useEffect(() => {
    if (state.isComplete) {
      stop();
    }
  }, [state.isComplete, stop]);

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 max-w-7xl mx-auto px-2 sm:px-4 py-3 sm:py-4">
      {/* Main Call Area */}
      <div className="flex-1 space-y-3 sm:space-y-4">
        {/* Video Call Container */}
        <div className="bg-gray-900 rounded-xl sm:rounded-2xl overflow-hidden border border-gray-700/50 relative">
          {!state.isCallAnswered ? (
            <div className="aspect-video bg-gray-900 flex items-center justify-center">
              <div className="text-center p-6">
                <span className="text-5xl sm:text-6xl block mb-3 animate-pulse">{persona.avatar}</span>
                <p className="text-sm sm:text-base font-semibold text-white mb-1">
                  {isHindi ? 'इनकमिंग कॉल...' : 'Incoming Call...'}
                </p>
                <p className="text-xs sm:text-sm text-gray-400 mb-4">
                  {isHindi
                    ? `${persona.nameHi} - ${persona.titleHi}, ${persona.departmentHi}`
                    : `${persona.name} - ${persona.title}, ${persona.department}`}
                </p>
                <div className="flex items-center justify-center gap-3 sm:gap-4">
                  <button
                    onClick={() => dispatch({ type: 'ANSWER_CALL' })}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-green-600 hover:bg-green-500 text-white flex items-center justify-center text-2xl transition-all shadow-lg shadow-green-600/30"
                  >
                    📞
                  </button>
                  <button
                    onClick={() => dispatch({ type: 'DECLINE_CALL' })}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center text-2xl transition-all shadow-lg shadow-red-600/30"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Main Video - Officer */}
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                <div className="text-center z-10">
                  <span className="text-6xl sm:text-7xl md:text-8xl block mb-2">{persona.avatar}</span>
                  <div className={`inline-block px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold text-white ${persona.badgeColor}`}>
                    {persona.badge}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1">
                    {isHindi ? persona.nameHi : persona.name}
                  </p>
                </div>

                {/* Speaking Indicator */}
                {isSpeaking && (
                  <div className="absolute bottom-14 sm:bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-1">
                    <span className="w-1 h-3 sm:h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
                    <span className="w-1 h-4 sm:h-5 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '200ms' }} />
                    <span className="w-1 h-3 sm:h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '400ms' }} />
                  </div>
                )}

                {/* Call Timer */}
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-black/60 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 text-[10px] sm:text-xs text-white font-mono">
                  {formatTimer(state.callTimer)}
                </div>

                {/* Scam Stage Indicator */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-black/60 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 flex items-center gap-1.5">
                  <span className="text-[10px] sm:text-xs text-gray-300">
                    {isHindi ? 'चरण' : 'Stage'} {state.scamStage}/5
                  </span>
                </div>

                {/* User Video (PiP) */}
                <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 w-20 h-28 sm:w-24 sm:h-32 md:w-28 md:h-36 bg-gray-700 rounded-lg sm:rounded-xl overflow-hidden border-2 border-gray-600 shadow-lg">
                  {isVideoOn ? (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <span className="text-2xl sm:text-3xl">👤</span>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                      <span className="text-xl sm:text-2xl">📷</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Call Controls */}
              <div className="flex items-center justify-center gap-2 sm:gap-4 py-2 sm:py-3 bg-gray-800/80 flex-wrap px-2">
                <button
                  onClick={() => setIsMicMuted(!isMicMuted)}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base transition-all ${
                    isMicMuted ? 'bg-red-600/30 text-red-400' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  title={isMicMuted ? 'Unmute microphone' : 'Mute microphone'}
                >
                  {isMicMuted ? '🔇' : '🎤'}
                </button>
                <button
                  onClick={() => setIsVideoOn(!isVideoOn)}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base transition-all ${
                    !isVideoOn ? 'bg-red-600/30 text-red-400' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  title={isVideoOn ? 'Turn off video' : 'Turn on video'}
                >
                  {isVideoOn ? '📹' : '📷'}
                </button>
                <button
                  onClick={toggleMute}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base transition-all ${
                    isMuted ? 'bg-gray-700 hover:bg-gray-600 text-gray-400' : 'bg-green-700/40 text-green-400 hover:bg-green-700/60'
                  }`}
                  title={isMuted ? 'Enable AI voice' : 'Mute AI voice'}
                >
                  {isMuted ? '🔈' : '🔊'}
                </button>
                <button
                  onClick={() => {
                    if (!isTyping) {
                      const officerMsg = isHindi && step.officerMessageHi ? step.officerMessageHi : step.officerMessage;
                      speak(officerMsg, isHindi ? 'hi' : 'en');
                    }
                  }}
                  disabled={isTyping || isMuted}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base transition-all ${
                    isSpeaking
                      ? 'bg-green-600/40 text-green-400 animate-pulse'
                      : isTyping || isMuted
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  title={isSpeaking ? 'Playing...' : 'Replay voice'}
                >
                  🔊
                </button>
                <button
                  onClick={() => setShowChat(!showChat)}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base transition-all ${
                    showChat ? 'bg-blue-600/30 text-blue-400' : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                  }`}
                  title="Chat"
                >
                  💬
                </button>
                <button
                  onClick={() => dispatch({ type: 'END_CALL' })}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center text-sm sm:text-base transition-all shadow-lg shadow-red-600/30"
                  title="End call"
                >
                  ✕
                </button>
              </div>
            </>
          )}
        </div>

        {/* Officer Message */}
        {state.isCallAnswered && (
          <div className="bg-gray-800/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-gray-700/50">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg sm:text-xl">{persona.avatar}</span>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  {isHindi ? persona.nameHi : persona.name}
                </p>
                <p className="text-[10px] text-gray-500">
                  {isHindi ? persona.titleHi : persona.title}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                {isSpeaking && (
                  <span className="text-[10px] text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    {isHindi ? 'बोल रहे हैं...' : 'Speaking...'}
                  </span>
                )}
                {isOnDelay && (
                  <span className="text-[10px] text-yellow-400 animate-pulse">
                    {isHindi ? 'कनेक्ट हो रहा है...' : 'Connecting...'}
                  </span>
                )}
                {isTyping && !isOnDelay && (
                  <span className="text-[10px] text-gray-500 animate-pulse">
                    {isHindi ? 'टाइप कर रहे हैं...' : 'Typing...'}
                  </span>
                )}
              </div>
            </div>
            <div className="bg-gray-900/50 rounded-lg p-3 sm:p-4">
              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed min-h-[40px]">
                {isOnDelay ? (
                  <span className="text-gray-500 animate-pulse">
                    {isHindi ? 'सुरक्षित कनेक्शन स्थापित हो रहा है...' : 'Establishing secure connection...'}
                  </span>
                ) : (displayedMessage || officerMsg.substring(0, 50))}
                {isTyping && <span className="inline-block w-1.5 h-3 sm:h-4 bg-blue-400 ml-0.5 animate-pulse" />}
              </p>
            </div>
            {!isTyping && !isOnDelay && (
              <div className="mt-2 flex items-center justify-end gap-3">
                {!isMuted && (
                  <button
                    onClick={() => speak(officerMsg, isHindi ? 'hi' : 'en')}
                    className="text-[10px] sm:text-xs text-gray-400 hover:text-green-400 font-medium transition-colors"
                  >
                    {isSpeaking ? (isHindi ? '🔊 बोल रहे हैं...' : '🔊 Playing...') : (isHindi ? '🔊 दोबारा सुनें' : '🔊 Play again')}
                  </button>
                )}
                <button
                  onClick={() => {
                    setShowExplanation(!showExplanation);
                    dispatch({ type: 'TOGGLE_LEARNING' });
                  }}
                  className="text-[10px] sm:text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors"
                >
                  {showExplanation
                    ? (isHindi ? 'व्याख्या छिपाएं' : 'Hide Explanation')
                    : (isHindi ? 'यह स्कैम क्यों है?' : 'Why is this a scam?')}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Learning Explanation */}
        {showExplanation && !isTyping && (
          <LearningMode step={step} />
        )}

        {/* Decision Buttons */}
        {!isTyping && step.decisions.length > 0 && step.decisions.some(d => d.nextStepId !== '__END__' || state.isComplete) && (
          <DecisionPanel step={step} />
        )}
      </div>

      {/* Side Panel */}
      <div className="w-full lg:w-80 xl:w-96 space-y-3">
        <ScamAlertPanel currentStep={step} />
        <EmotionalBar />
      </div>
    </div>
  );
}
