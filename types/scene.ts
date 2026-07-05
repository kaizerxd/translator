export type VocabularyItem = {
  id: string;
  word: string;
  translation: string;
  imageUrl: string;
  hint?: string;
};

export type LearningScene = {
  id: string;
  title: string;
  description: string;
  setting: 'sitting' | 'kitchen' | 'street' | 'store';
  items: VocabularyItem[];
};

export type ScenePhase = 'intro' | 'flashcards' | 'quiz' | 'complete';
