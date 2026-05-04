import { Answer, QuestionWithAnswer } from './types';

export const toAnswers = (questions: QuestionWithAnswer[]): Answer[] => {
  return questions.map((q) => ({
    id: q.id,
    value: q.value || '',
  })) satisfies Answer[];
};
