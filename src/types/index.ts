export interface DecisionOption {
  id: string;
  text: string;
  textHi?: string;
  nextStepId: string;
  isCorrect: boolean;
  explanation: string;
  emotionalImpact: 'calm' | 'confused' | 'scared' | 'panicked';
  correctAction?: string;
}

export interface DialogueStep {
  id: string;
  officerMessage: string;
  officerMessageHi?: string;
  redFlags?: string[];
  redFlagsHi?: string[];
  learningTip?: string;
  learningTipHi?: string;
  emotionalState?: 'calm' | 'confused' | 'scared' | 'panicked';
  decisions: DecisionOption[];
}

export interface ScenarioPersona {
  id: string;
  name: string;
  nameHi: string;
  title: string;
  titleHi: string;
  department: string;
  departmentHi: string;
  avatar: string;
  badge: string;
  badgeColor: string;
}

export interface ScenarioResult {
  stepId: string;
  officerMessage: string;
  userChoice: string;
  correctAnswer: string;
  wasCorrect: boolean;
  redFlags: string[];
  explanation: string;
}

export interface AwarenessScore {
  totalSteps: number;
  correctDecisions: number;
  awarenessLevel: string;
  scamRecognition: string;
  decisionQuality: string;
  riskLevel: string;
  score: number;
  feedback: string;
  feedbackHi: string;
  detectedRedFlags: number;
  totalRedFlags: number;
  finalEmotionalState: string;
  timeline: ScenarioResult[];
}

export interface Scenario {
  id: string;
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  difficulty: 'easy' | 'medium' | 'hard';
  icon: string;
  color: string;
  persona: ScenarioPersona;
  initialMessage: string;
  initialMessageHi?: string;
  steps: DialogueStep[];
}

export type Language = 'en' | 'hi' | 'pa' | 'bn' | 'mr' | 'ta' | 'te' | 'gu' | 'kn' | 'ml';

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  hi: 'हिन्दी',
  pa: 'ਪੰਜਾਬੀ',
  bn: 'বাংলা',
  mr: 'मराठी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
  gu: 'ગુજરાતી',
  kn: 'ಕನ್ನಡ',
  ml: 'മലയാളം',
};

export const INDIAN_LANGUAGES: Language[] = ['hi', 'pa', 'bn', 'mr', 'ta', 'te', 'gu', 'kn', 'ml'];
