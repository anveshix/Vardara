export interface NoteFramework {
  name: string;
  steps: string[];
  matrix?: string;
}

export interface NoteCaseStudy {
  company: string;
  challenge: string;
  intervention: string;
  outcome: string;
  lesson: string;
}

export interface NoteSelfAudit {
  prompt: string;
  checklist: string[];
}

export interface NoteSection {
  title: string;
  definition: string;
  deepTheory?: string[];
  framework?: NoteFramework;
  caseStudy?: NoteCaseStudy;
  terms?: string[];
  analogy?: string;
  takeaway?: string;
  formulaOrMetric?: string;
  selfAudit?: NoteSelfAudit;
  commonMistakes?: string[];
  practiceDrill?: {
    title?: string;
    steps: string[];
  };
  quickTemplate?: {
    title?: string;
    content: string;
  };
}

export interface FlashcardItem {
  term: string;
  definition: string;
  analogy?: string;
  applicationHint?: string;
}

export interface QuizQuestion {
  lessonId?: number;
  question: string;
  options: string[];
  correctAnswer: number | string;
  explanation: string;
  difficulty?: string;
}

export interface SlideItem {
  title: string;
  subtitle?: string;
  type?: string;
  content: string[];
  frameworkVisual?: string;
  imageUrl?: string;
  imageLayout?: 'split' | 'full' | 'none';
  imageCaption?: string;
  speakerNotes?: string;
}

export interface MindMapNode {
  name?: string;
  title?: string;
  children?: MindMapNode[];
  branches?: Array<{ name: string; leaves?: string[] }>;
}

export interface LearningMaterials {
  notes?: NoteSection[];
  mindMap?: MindMapNode;
  flashcards?: FlashcardItem[];
  quiz?: QuizQuestion[];
  slides?: SlideItem[];
}

export interface CourseInfo {
  id?: string;
  slug?: string;
  title: string;
  level?: string;
  hobby?: string;
  category?: string;
  icon?: string;
  moduleCount?: number;
  publisher?: string;
  content_developer?: string;
}

export interface TutorContext {
  courseTitle?: string;
  lessonTitle?: string;
  summary?: string;
}

export interface IssuedCertificateRecord {
  certId: string;
  courseId: string;
  courseTitle: string;
  category: string;
  level: string;
  icon: string;
  studentName: string;
  scorePercentage: number;
  issuedAt: string;
}
