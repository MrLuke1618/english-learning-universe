export interface UserProgress {
  energy: number; // Max 100
  coins: number;
  completedQuests: string[];
  focusScore: number; // percentage
  status: "Active" | "Distracted" | "Break";
}

export interface VocabularyWord {
  word: string;
  pronunciation: string;
  meaning: string;
  association: string; // visual prompt/association mnemonic
  topic: string;
}

export interface GrammarErrorQuestion {
  id: string;
  wrongSentence: string;
  correctSentence: string;
  errorPart: string; // The part that's wrong (e.g. "running")
  correctionSnippet: string; // E.g., "is running"
  missingWord: string; // "is", "are", "am", etc.
  hintEn: string;
  hintVi: string;
  explanationEn: string;
  explanationVi: string;
}

export interface LabExperiment {
  id: string;
  title: string;
  category: "Math" | "Science";
  objectiveVi: string;
  objectiveEn: string;
  content: {
    question: string;
    questionVi: string;
    options: string[];
    answerIndex: number;
    visualAidEmoji: string;
    labNotes: string;
  };
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}
