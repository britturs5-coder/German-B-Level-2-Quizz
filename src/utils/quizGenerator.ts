import { QuizQuestion } from '../types/quiz';

interface WordItem {
  deutsch: string;
  [key: string]: string;
}

interface VerbItem {
  infinitiv?: string;
  deutsch?: string;
  [key: string]: string | undefined;
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateQuizQuestions(
  data: {
    nouns: WordItem[];
    adjectives: WordItem[];
    adverbs: WordItem[];
    modalVerbs: VerbItem[];
    regularVerbs: VerbItem[];
    irregularVerbs: VerbItem[];
  },
  language: string,
  count: number = 10
): QuizQuestion[] {
  const allWords: Array<{ word: WordItem | VerbItem; category: QuizQuestion['category'] }> = [
    ...data.nouns.map(w => ({ word: w, category: 'noun' as const })),
    ...data.adjectives.map(w => ({ word: w, category: 'adjective' as const })),
    ...data.adverbs.map(w => ({ word: w, category: 'adverb' as const })),
    ...data.modalVerbs.map(w => ({ word: w, category: 'modalverb' as const })),
    ...data.regularVerbs.map(w => ({ word: w, category: 'regularverb' as const })),
    ...data.irregularVerbs.map(w => ({ word: w, category: 'irregularverb' as const })),
  ];

  const shuffled = shuffleArray(allWords);
  const selected = shuffled.slice(0, count);

  return selected.map((item, index) => {
    const word = item.word;
    const germanWord = 'deutsch' in word ? word.deutsch : word.infinitiv || '';
    const correctAnswer = word[language] || '';

    const otherWords = shuffleArray(
      allWords.filter(w => w !== item && w.word[language])
    )
      .slice(0, 3)
      .map(w => w.word[language] as string);

    const options = shuffleArray([...otherWords, correctAnswer]);

    return {
      id: `q-${index}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      germanWord,
      correctAnswer,
      options,
      category: item.category,
    };
  });
}
