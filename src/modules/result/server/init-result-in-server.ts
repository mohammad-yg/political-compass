'use server';

import z from 'zod';

import { Answer } from '../../exam/types';
import { resultRegistry } from '../result-registry';
import { InitResult } from '../types';

export const initResultInServer: InitResult = async (answers: Answer[]) => {
  const validatedAnswers = answersSchema.parse(answers);

  return resultRegistry.initResult(validatedAnswers);
};

const answersSchema: z.ZodType<Answer[]> = z.array(
  z.object({
    id: z.string(),
    value: z.string(),
  })
);
