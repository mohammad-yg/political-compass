import { QuestionRepository, Question } from '../types';
import { questionsSchema } from '../validators';

import questionsData from '@/src/data/questions.json';
import { logger } from '@/src/lib/logging';

export const questionRepository = (): QuestionRepository => ({
  getAll: () => {
    try {
      const data = questionsSchema.parse(questionsData) satisfies Question[];
      return { success: true, data };
    } catch (error) {
      logger.error('questions-repository', 'validation_data.json', { error });

      return {
        success: false,
        error: { key: 'invalid_data' },
      };
    }
  },
});
