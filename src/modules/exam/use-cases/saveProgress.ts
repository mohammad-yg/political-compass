import { Answer } from '../types';

import { StorageRepository } from '@/src/lib/storage/types';

export const createSaveProgress =
  (storageRepository: StorageRepository) =>
  (answers: Answer[]): void => {
    storageRepository.set('exam', {
      answers: answers,
      status: 'progress',
    });
  };
