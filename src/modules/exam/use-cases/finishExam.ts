import { Answer, FinishExam } from '../types';

import { StorageRepository } from '@/src/lib/storage/types';
import { failed, success } from '@/src/utils/result';

export const createFinishExam =
  (storageRepository: StorageRepository): FinishExam =>
  (answers: Answer[]) => {
    let isValid = true;

    if (!answers.every((q) => (q.value?.length ?? 0) > 0)) isValid = false;

    if (!isValid) return failed();

    storageRepository.set('exam', {
      answers,
      status: 'finished',
    });

    return success();
  };
