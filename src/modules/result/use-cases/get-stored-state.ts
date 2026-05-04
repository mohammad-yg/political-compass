import { GetStoredState } from '../types';

import { StorageRepository } from '@/src/lib/storage/types';

export const createGetStoredState =
  (storageRepository: StorageRepository): GetStoredState =>
  () => {
    const exam = storageRepository.get('exam');

    if (!exam) {
      storageRepository.remove('exam');
      return { status: 'invalid' };
    }

    if (exam.status === 'progress' || exam.answers.length < 1)
      return { status: 'in_progress' };

    return { status: 'success', answers: exam.answers };
  };
