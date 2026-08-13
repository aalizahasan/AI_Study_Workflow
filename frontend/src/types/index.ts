export type EducationLevel = 'High School' | 'Undergraduate' | 'Graduate' | 'PhD' | 'Self-Learner';
export type LearningStyle = 'Visual' | 'Auditory' | 'Reading/Writing' | 'Kinesthetic' | 'Mixed';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  educationLevel: EducationLevel;
  major: string;
  studyGoals: string[];
  learningStyle: LearningStyle;
  streak: number;
  totalHours: number;
  docsCount: number;
  quizzesCompleted: number;
  avgQuizScore: number;
  isOnboarded: boolean;
}

export type DocumentType = 'pdf' | 'docx' | 'txt' | 'notes';
export type ProcessingStatus = 'processing' | 'ready' | 'error';

export interface DocumentChunk {
  id: string;
  pageNumber: number;
  content: string;
}

export interface DocumentItem {
  id: string;
  title: string;
  type: DocumentType;
  uploadDate: string;
  numPages: number;
  fileSize: string;
  processingStatus: ProcessingStatus;
  lastOpened: string;
  tags: string[];
  isFavorite: boolean;
  folderId?: string;
  content: string;
  summaryShort?: string;
  summaryDetailed?: string;
  keyPoints?: string[];
  definitions?: { term: string; definition: string }[];
  formulas?: { name: string; formula: string; explanation: string }[];
  chunks?: DocumentChunk[];
}

export interface Folder {
  id: string;
  name: string;
  color?: string;
}

export type TutorMode = 'Explain' | 'Deep Dive' | 'Beginner Mode' | 'Exam Mode' | 'Socratic Mode' | 'Example Mode';

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  pageReference?: string;
  timestamp: string;
  mode?: TutorMode;
}

export interface Conversation {
  id: string;
  title: string;
  documentId?: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}

export interface Note {
  id: string;
  title: string;
  content: string;
  folderId?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}

export type QuestionType = 'mcq' | 'tf' | 'short';
export type QuizDifficulty = 'easy' | 'medium' | 'hard' | 'mixed';

export interface QuizQuestion {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  topic: string;
}

export interface Quiz {
  id: string;
  title: string;
  documentId?: string;
  numQuestions: number;
  difficulty: QuizDifficulty;
  questionTypes: QuestionType[];
  createdAt: string;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  date: string;
  timeSpentMinutes: number;
  userAnswers: Record<string, string>;
  weakTopics: string[];
  recommendations: string[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  topic: string;
  status: 'unstudied' | 'know' | 'practice';
}

export interface FlashcardDeck {
  id: string;
  title: string;
  documentId?: string;
  totalCards: number;
  knownCards: number;
  needPracticeCards: number;
  cards: Flashcard[];
}

export interface StudyPlanWeek {
  weekNumber: number;
  title: string;
  topics: string[];
  status: 'done' | 'current' | 'pending';
}

export interface StudyPlan {
  id: string;
  examTitle: string;
  examDate: string;
  targetSubject: string;
  weeks: StudyPlanWeek[];
}

export interface StudySessionItem {
  id: string;
  title: string;
  subject: string;
  type: 'exam' | 'assignment' | 'session';
  date: string;
  durationMinutes: number;
  status: 'upcoming' | 'completed';
}

export interface AIRecommendation {
  id: string;
  text: string;
  actionText: string;
  link: string;
  type: 'warning' | 'tip' | 'reminder';
}

export interface GlobalSearchResult {
  id: string;
  title: string;
  category: 'document' | 'note' | 'flashcard' | 'quiz' | 'chat';
  subtitle: string;
  link: string;
}
