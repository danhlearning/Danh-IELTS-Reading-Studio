export interface PrefixItem {
  p: string;
  m: string;
  ex: string;
}

export interface InfoCard {
  type: 'info';
  badge: string;
  title: string;
  chunks: string[];
}

export interface QuizCard {
  type: 'quiz';
  badge: string;
  question: string;
  options: string[];
  answer: number;
  hint1: string;
  hint2: string;
  hint3: string;
  explain: string;
}

export interface SliderCard {
  type: 'slider';
  badge: string;
  title: string;
  html: string;
}

export interface SkimDemoCard {
  type: 'skimdemo';
  badge: string;
  title: string;
  html: string;
}

export interface PrefixesCard {
  type: 'prefixes';
  page: number;
  badge: string;
  title: string;
  html: string;
}

export interface PracticeQuestion {
  id: string;
  type: 'tfng' | 'gap' | 'mc';
  tfMode?: 'TFNG' | 'YNNG';
  q: string;
  options?: string[];
  ans: string[];
  ev: string;
  tip: string;
  h1: string;
  h2: string;
  h3: string;
  explain: string;
}

export interface PassageParagraph {
  p: string;
  html: string;
}

export interface PracticeCard {
  type: 'practice';
  badge: string;
  title: string;
  isBoss?: boolean;
  wordLimit?: number;
  allowNumber?: boolean;
  passage: PassageParagraph[];
  questions: PracticeQuestion[];
}

export type StageCard =
  | InfoCard
  | QuizCard
  | SliderCard
  | SkimDemoCard
  | PrefixesCard
  | PracticeCard;

export interface Stage {
  id: string;
  region: string;
  icon: string;
  title: string;
  xp: number;
  isBoss?: boolean;
  passageNumber?: 1 | 2 | 3;
  cards: StageCard[];
}

export interface DictEntry {
  ipa: string;
  pos: string;
  vi: string;
  para: string[];
  note: string;
}

export interface MorphAffix {
  p?: string;
  m?: string;
  s?: string;
  pos?: string;
  hint?: string;
}

export interface AnswerRecord {
  val: string;
  ok: boolean;
  diag: string | null;
}

export interface QuizRecord {
  picked: number;
  ok: boolean;
}

export interface KeywordItem {
  q: string;
  kq: string;
  kt: string;
}

export interface SavedVocabItem {
  word: string;
  ipa: string;
  pos: string;
  vi: string;
  para: string[];
  note: string;
  stageId: string;
  stageTitle: string;
  mastered: boolean;
  addedAt: number;
}

export type BandGoal = '5.0-5.5' | '6.0-7.0' | '7.5+';
export type ThemeMode = 'light' | 'dark';

export interface AppState {
  stageId: string;
  cardIdx: number;
  practiceQIdx: Record<string, number>;
  completedStages: string[];
  answers: Record<string, AnswerRecord>;
  quizDone: Record<string, QuizRecord>;
  combo: number;
  bestCombo: number;
  streak: number;
  lastDate: string;
  sound: boolean;
  showTips: boolean;
  bandGoal: BandGoal;
  theme: ThemeMode;
  passageFontSize: number;
  passageHighlights: Record<string, string[]>;
  keywords: KeywordItem[];
  savedVocab: SavedVocabItem[];
}

export interface EvalResult {
  ok: boolean;
  diag: string | null;
}

export interface DictResolveResult {
  key: string;
  entry: DictEntry;
  exact: boolean;
}

export interface MorphAnalysis {
  prefix: MorphAffix | null;
  suffix: MorphAffix | null;
  stem: string;
}

export interface PassageCitation {
  paragraphLabel: string;
  citedSentence: string;
  fullParagraphHtml: string;
  hasExtraContext: boolean;
  evidenceId: string;
}

export interface WrongQuestionItem {
  stageId: string;
  stageIcon: string;
  stageTitle: string;
  cardIdx: number;
  qIdx: number;
  question: PracticeQuestion;
  userVal: string;
}

export interface CourseStats {
  completedStageCount: number;
  totalStages: number;
  totalPracticeQuestions: number;
  solvedPracticeQuestions: number;
  attemptedPracticeQuestions: number;
  accuracyPct: number;
  estimatedBand: string;
  wrongQuestions: WrongQuestionItem[];
}
