'use client';

import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import { Scenario, DialogueStep, DecisionOption, ScenarioResult, AwarenessScore, Language, INDIAN_LANGUAGES } from '@/types';
import { scenarios, getScenarioById } from '@/data/scenarios';
import en from '@/i18n/en';
import hi from '@/i18n/hi';
import pa from '@/i18n/pa';
import bn from '@/i18n/bn';
import mr from '@/i18n/mr';
import ta from '@/i18n/ta';
import te from '@/i18n/te';
import gu from '@/i18n/gu';
import kn from '@/i18n/kn';
import ml from '@/i18n/ml';

interface GameState {
  language: Language;
  currentScenario: Scenario | null;
  currentStepId: string;
  stepHistory: ScenarioResult[];
  detectedRedFlags: string[];
  emotionalState: 'calm' | 'confused' | 'scared' | 'panicked';
  callTimer: number;
  isCallActive: boolean;
  isCallAnswered: boolean;
  isComplete: boolean;
  showLearning: boolean;
  showTimeline: boolean;
  showScore: boolean;
  scamStage: number;
}

type GameAction =
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'START_SCENARIO'; payload: string }
  | { type: 'ANSWER_CALL' }
  | { type: 'DECLINE_CALL' }
  | { type: 'MAKE_DECISION'; payload: { decision: DecisionOption; step: DialogueStep } }
  | { type: 'NEXT_STEP'; payload: string }
  | { type: 'END_CALL' }
  | { type: 'TOGGLE_LEARNING' }
  | { type: 'TOGGLE_TIMELINE' }
  | { type: 'SHOW_SCORE' }
  | { type: 'TICK_TIMER' }
  | { type: 'SET_EMOTIONAL_STATE'; payload: 'calm' | 'confused' | 'scared' | 'panicked' }
  | { type: 'RESET' };

const initialState: GameState = {
  language: 'en',
  currentScenario: null,
  currentStepId: '',
  stepHistory: [],
  detectedRedFlags: [],
  emotionalState: 'calm',
  callTimer: 0,
  isCallActive: false,
  isCallAnswered: false,
  isComplete: false,
  showLearning: false,
  showTimeline: false,
  showScore: false,
  scamStage: 1,
};

function calculateAwarenessScore(state: GameState): AwarenessScore {
  const totalSteps = state.stepHistory.length;
  const correctDecisions = state.stepHistory.filter(s => s.wasCorrect).length;
  const totalRedFlags = state.stepHistory.reduce((acc, step) => acc + step.redFlags.length, 0);
  const score = totalSteps > 0 ? Math.round((correctDecisions / totalSteps) * 100) : 0;

  let awarenessLevel: string;
  let scamRecognition: string;
  let decisionQuality: string;
  let riskLevel: string;
  let feedback: string;
  let feedbackHi: string;

  if (score >= 76) {
    awarenessLevel = 'Excellent';
    scamRecognition = 'Expert';
    decisionQuality = 'Excellent';
    riskLevel = 'Low';
    feedback = 'Excellent awareness! You would likely identify and avoid a Digital Arrest scam in real life.';
    feedbackHi = 'उत्कृष्ट जागरूकता! आप वास्तविक जीवन में डिजिटल अरेस्ट स्कैम को पहचानने और उससे बचने की संभावना रखते हैं।';
  } else if (score >= 51) {
    awarenessLevel = 'Good';
    scamRecognition = 'Intermediate';
    decisionQuality = 'Good';
    riskLevel = 'Medium';
    feedback = 'Good awareness! You identified most red flags. With more practice, you will be well-prepared.';
    feedbackHi = 'अच्छी जागरूकता! आपने अधिकांश रेड फ्लैग की पहचान की। और अभ्यास से आप अच्छी तरह से तैयार हो जाएंगे।';
  } else if (score >= 31) {
    awarenessLevel = 'Average';
    scamRecognition = 'Basic';
    decisionQuality = 'Average';
    riskLevel = 'High';
    feedback = 'You identified some scam indicators but missed several. Practice more to improve.';
    feedbackHi = 'आपने कुछ स्कैम संकेतकों की पहचान की लेकिन कई को छोड़ दिया। सुधार के लिए और अभ्यास करें।';
  } else {
    awarenessLevel = 'Needs Improvement';
    scamRecognition = 'Novice';
    decisionQuality = 'Poor';
    riskLevel = 'High';
    feedback = 'You need more practice. Study the red flags and try again.';
    feedbackHi = 'आपको अधिक अभ्यास की आवश्यकता है। रेड फ्लैग का अध्ययन करें और पुनः प्रयास करें।';
  }

  return {
    totalSteps,
    correctDecisions,
    awarenessLevel,
    scamRecognition,
    decisionQuality,
    riskLevel,
    score,
    feedback,
    feedbackHi,
    detectedRedFlags: state.detectedRedFlags.length,
    totalRedFlags,
    finalEmotionalState: state.emotionalState,
    timeline: state.stepHistory,
  };
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };

    case 'START_SCENARIO': {
      const scenario = getScenarioById(action.payload);
      if (!scenario) return state;
      return {
        ...state,
        currentScenario: scenario,
        currentStepId: scenario.steps[0]?.id || '',
        stepHistory: [],
        detectedRedFlags: [],
        emotionalState: 'calm',
        callTimer: 0,
        isCallActive: true,
        isCallAnswered: false,
        isComplete: false,
        showLearning: false,
        showTimeline: false,
        showScore: false,
        scamStage: 1,
      };
    }

    case 'ANSWER_CALL':
      return { ...state, isCallAnswered: true };

    case 'DECLINE_CALL':
      return { ...state, isCallActive: false, isComplete: true, showScore: true };

    case 'MAKE_DECISION': {
      const { decision, step } = action.payload;
      const newRedFlags = step.redFlags ? [...state.detectedRedFlags, ...step.redFlags] : state.detectedRedFlags;
      const result: ScenarioResult = {
        stepId: step.id,
        officerMessage: step.officerMessage,
        userChoice: decision.text,
        correctAnswer: decision.correctAction || '',
        wasCorrect: decision.isCorrect,
        redFlags: step.redFlags || [],
        explanation: decision.explanation,
      };

      const isEnd = decision.nextStepId === '__END__';
      const nextStage = isEnd ? 5 : state.scamStage + 1;

      return {
        ...state,
        currentStepId: decision.nextStepId,
        stepHistory: [...state.stepHistory, result],
        detectedRedFlags: newRedFlags,
        emotionalState: decision.emotionalImpact,
        scamStage: nextStage,
        isComplete: isEnd,
        showScore: isEnd,
      };
    }

    case 'NEXT_STEP': {
      return {
        ...state,
        currentStepId: action.payload,
      };
    }

    case 'END_CALL':
      return { ...state, isCallActive: false, isComplete: true, showScore: true };

    case 'TOGGLE_LEARNING':
      return { ...state, showLearning: !state.showLearning };

    case 'TOGGLE_TIMELINE':
      return { ...state, showTimeline: !state.showTimeline };

    case 'SHOW_SCORE':
      return { ...state, showScore: true };

    case 'TICK_TIMER':
      return { ...state, callTimer: state.callTimer + 1 };

    case 'SET_EMOTIONAL_STATE':
      return { ...state, emotionalState: action.payload };

    case 'RESET':
      return { ...initialState, language: state.language };

    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  getCurrentStep: () => DialogueStep | undefined;
  getCurrentScenario: () => Scenario | null;
  getAwarenessScore: () => AwarenessScore;
  t: (key: string) => string;
  useHindiContent: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const getCurrentStep = useCallback(() => {
    if (!state.currentScenario) return undefined;
    return state.currentScenario.steps.find(s => s.id === state.currentStepId);
  }, [state.currentScenario, state.currentStepId]);

  const getCurrentScenario = useCallback(() => {
    return state.currentScenario;
  }, [state.currentScenario]);

  const getAwarenessScore = useCallback(() => {
    return calculateAwarenessScore(state);
  }, [state]);

  const getTranslation = useCallback((key: string): string => {
    const keys = key.split('.');
    const translationsMap: Record<string, unknown> = {
      en, hi, pa, bn, mr, ta, te, gu, kn, ml,
    };
    let value: unknown = translationsMap[state.language] || translationsMap.en;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in (value as Record<string, unknown>)) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return typeof value === 'string' ? value : key;
  }, [state.language]);

  const useHindiContent = state.language === 'hi' || INDIAN_LANGUAGES.includes(state.language);

  const contextValue = {
    state, dispatch,
    getCurrentStep,
    getCurrentScenario,
    getAwarenessScore,
    t: getTranslation,
    useHindiContent,
  };

  return (
    <GameContext.Provider value={{ state, dispatch, getCurrentStep, getCurrentScenario, getAwarenessScore, t: getTranslation, useHindiContent }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
