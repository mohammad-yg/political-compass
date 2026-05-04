import { GetSavedProgress, SavedProgress } from '../types';

import { StorageRepository } from '@/src/lib/storage/types';

export const createGetSavedProgress =
  (repository: StorageRepository): GetSavedProgress =>
  (): SavedProgress | null => {
    const answers = repository.get('exam')?.answers;
    if (!answers) return null;

    return {
      answers,
    };
  };
