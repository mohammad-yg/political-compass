'use server';

import z from 'zod';

import { Answer } from '../../exam/types';
import { resultRegistry } from '../result-registry';
import { InitResult } from '../types';

export const initResultInServer: InitResult = async (args) => {
  const validatedAnswers = answersSchema.parse(args.answers);

  return resultRegistry.initResult({
    answers: validatedAnswers,
    coordinate: args.coordinate,
  });
};

const answersSchema: z.ZodType<Answer[]> = z.array(
  z.object({
    id: z.string(),
    value: z.string(),
  })
);
