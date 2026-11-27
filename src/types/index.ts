export type TopicId = 'food' | 'health' | 'eco';

export type JourneyStep =
  | 'landing'
  | 'profile'
  | 'pretest'
  | 'preresult'
  | 'learn'
  | 'activity'
  | 'posttest'
  | 'finalresult'
  | 'feedback'
  | 'thankyou'
  | 'allcompleted'
  | 'admin';

export interface QuizOption {
  id: string; // 'A' | 'B' | 'C' | 'D'
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
  correctAnswer: string;
  explanation: string;
}

export interface LearningCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  keyPoints: string[];
  deepDive: {
    heading: string;
    description: string;
    takeaway: string;
    factNumber?: string;
  };
  didYouKnow?: string;
}

export interface MythFactItem {
  id: string;
  statement: string;
  isFact: boolean;
  revealHeading: string;
  revealExplanation: string;
  practicalTip: string;
}

export interface BodyPartExplorer {
  id: string;
  name: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
  highlight: string;
}

export interface WasteSortingItem {
  id: string;
  name: string;
  emoji: string;
  category: 'Organic' | 'Recyclable / Dry' | 'E-Waste' | 'Special Handling';
  feedbackText: string;
  fact: string;
}

export interface TopicConfig {
  id: TopicId;
  title: string;
  shortTitle: string;
  heroHeadline: string;
  heroSubtitle: string;
  tagline: string;
  theme: {
    primary: string;
    primaryHover: string;
    secondary: string;
    bg: string;
    cardBorder: string;
    badgeBg: string;
    badgeText: string;
    gradient: string;
    accentGlow: string;
    cardBg: string;
    lightTint: string;
  };
  iconName: string;
  emoji: string;
  badgeName: string;
  badgeSubtitle: string;
  preTestQuestions: QuizQuestion[];
  postTestQuestions: QuizQuestion[];
  learningCards: LearningCard[];
  mythFact: MythFactItem;
  bodyExplorer?: BodyPartExplorer[];
  wasteItems?: WasteSortingItem[];
}

export interface ParticipantData {
  id: string;
  name: string;
  gender?: 'Female' | 'Male';
  age: number | string;
  occupation: string;
  education: string;
  city: string;
  experienceLevel?: string;
  topic: TopicId;
  preTestScore: number;
  preTestTotal: number;
  postTestScore: number;
  postTestTotal: number;
  improvementPercentage: number;
  feedback?: {
    usefulness: number;
    mostUseful: string;
    easyToUnderstand: string;
    wouldRecommend: string;
    takeaway: string;
  };
  createdAt: string;
}

export interface UserJourneyState {
  currentStep: JourneyStep;
  activeTopic: TopicId | null;
  participant: Partial<ParticipantData>;
  userPreAnswers: Record<number, string>;
  userPostAnswers: Record<number, string>;
  completedTopics: Record<TopicId, {
    preScore: number;
    preTotal: number;
    postScore: number;
    postTotal: number;
    improvement: number;
  }>;
}
