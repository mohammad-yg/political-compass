import { LoadQuestions, QuestionRepository } from '../types';

export const createLoadQuestions =
  (repository: QuestionRepository): LoadQuestions =>
  () => {
    return repository.getAll();
  };
