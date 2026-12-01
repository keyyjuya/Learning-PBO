export type Difficulty = "easy" | "medium" | "hard";

export type QuestionSourceType = "uas-inspired" | "original";

export type QuestionType =
  | "multiple-choice"
  | "predict-output"
  | "find-the-bug"
  | "complete-code"
  | "code-analysis"
  | "short-answer"
  | "implementation";

export type ContentIntegrityType = "source-based" | "supplementary";

export interface TerminologyItem {
  term: string;
  definition: string;
  sourcePage?: string;
}

export interface CodeExample {
  id: string;
  title: string;
  description: string;
  sourceType: ContentIntegrityType;
  sourcePage?: string;
  code: string;
  expectedOutput: string;
  walkthrough: string[];
}

export interface CommonMistake {
  title: string;
  description: string;
  wrongCode?: string;
  fixedCode?: string;
  sourceType: ContentIntegrityType;
}

export interface LessonSection {
  id: string;
  title: string;
  sourceType: ContentIntegrityType;
  sourcePage?: string;
  paragraphs: string[];
  bulletPoints?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  note?: string;
}

export interface PredictOutputCheckpoint {
  id: string;
  kind: "predict-output";
  title: string;
  prompt: string;
  code: string;
  options?: string[];
  expectedOutput: string;
  acceptedOutputs?: string[];
  explanation: string;
  sourceType: QuestionSourceType;
}

export interface FindBugCheckpoint {
  id: string;
  kind: "find-the-bug";
  title: string;
  prompt: string;
  buggyCode: string;
  hint: string;
  options: string[];
  correctOptionIndex: number;
  fixedCode: string;
  explanation: string;
  sourceType: QuestionSourceType;
}

export interface CompleteCodeCheckpoint {
  id: string;
  kind: "complete-code";
  title: string;
  prompt: string;
  codeTemplate: string;
  blanks: {
    id: string;
    label: string;
    acceptedAnswers: string[];
    placeholder?: string;
  }[];
  explanation: string;
  sourceType: QuestionSourceType;
}

export interface QuickQuizCheckpoint {
  id: string;
  kind: "quick-quiz";
  title: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceType: QuestionSourceType;
}

export interface MatchConceptCheckpoint {
  id: string;
  kind: "match-concept";
  title: string;
  prompt: string;
  pairs: {
    id: string;
    left: string;
    right: string;
  }[];
  explanation: string;
  sourceType: QuestionSourceType;
}

export interface CodeChallengeCheckpoint {
  id: string;
  kind: "code-challenge";
  title: string;
  prompt: string;
  starterCode: string;
  hint: string;
  modelSolution: string;
  expectedOutput: string;
  rubric: string[];
  sourceType: QuestionSourceType;
}

export type InteractiveCheckpoint =
  | PredictOutputCheckpoint
  | FindBugCheckpoint
  | CompleteCodeCheckpoint
  | QuickQuizCheckpoint
  | MatchConceptCheckpoint
  | CodeChallengeCheckpoint;

export interface DiagramData {
  title: string;
  caption: string;
  type:
    | "java-jvm"
    | "oop-class-object"
    | "encapsulation"
    | "inheritance-hierarchy"
    | "polymorphism-dispatch"
    | "abstract-interface"
    | "object-relations"
    | "exception-io-flow";
}

export interface ChapterData {
  id: string;
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  sourceFile: string;
  sourcePagesCount: number;
  introduction: string;
  learningObjectives: string[];
  conceptOverview: string;
  sections: LessonSection[];
  terminology: TerminologyItem[];
  codeExamples: CodeExample[];
  diagram: DiagramData;
  commonMistakes: CommonMistake[];
  checkpoints: InteractiveCheckpoint[];
  summary: string[];
  discussionQuestions: string[];
  labExperiments: {
    title: string;
    instructions: string[];
  }[];
  sourceReferences: string[];
}

export interface BlankSlot {
  id: string;
  label: string;
  acceptedAnswers: string[];
}

export interface QuestionItem {
  id: string;
  chapterId: string;
  chapterNumber: number;
  type: QuestionType;
  difficulty: Difficulty;
  sourceType: QuestionSourceType;
  learningObjective: string;
  referenceNote: string;
  question: string;
  code?: string;
  options?: string[];
  correctOptionIndex?: number;
  acceptedAnswers?: string[];
  blanks?: BlankSlot[];
  hint?: string;
  fixedCode?: string;
  modelAnswer: string;
  rubric?: string[];
  explanation: string;
  points: number;
}

export interface ExamAnswerRecord {
  questionId: string;
  selectedOptionIndex?: number;
  textAnswer?: string;
  blankAnswers?: Record<string, string>;
  flagged: boolean;
  selfRubricScore?: number; // 0..points for essay/implementation self-evaluation
}

export interface ActiveExamSession {
  id: string;
  title: string;
  startedAt: number;
  durationSeconds: number;
  questionIds: string[];
  answers: Record<string, ExamAnswerRecord>;
  currentIndex: number;
}

export interface ChapterBreakdown {
  chapterId: string;
  chapterNumber: number;
  totalQuestions: number;
  autoGradedQuestions: number;
  autoCorrect: number;
  earnedPoints: number;
  maxPoints: number;
}

export interface ExamResult {
  id: string;
  title: string;
  submittedAt: number;
  durationUsedSeconds: number;
  totalQuestions: number;
  autoGradedCount: number;
  autoCorrectCount: number;
  manualReviewCount: number;
  earnedAutoPoints: number;
  maxAutoPoints: number;
  maxTotalPoints: number;
  percentageAuto: number;
  answers: Record<string, ExamAnswerRecord>;
  questionIds: string[];
  chapterBreakdown: ChapterBreakdown[];
}

export interface PracticeAttempt {
  questionId: string;
  chapterId: string;
  isCorrect: boolean | null; // null for rubric-based open-ended questions
  attemptedAt: number;
}

export interface LearningPreferences {
  fontSize: "normal" | "comfortable";
  showWalkthroughExpanded: boolean;
}
