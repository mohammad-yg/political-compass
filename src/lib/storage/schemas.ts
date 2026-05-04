import { z } from 'zod';

export const storageSchemas = {
  exam: z.object({
    answers: z.array(z.object({ id: z.string(), value: z.string() })),
    status: z.enum(['progress', 'finished']),
  }),

  'user:preferences': z.object({
    termsAccepted: z.boolean(),
  }),
  clientInfo: z.object({
    isSubmitted: z.boolean(),
  }),
} as const;

export type StorageKey = keyof typeof storageSchemas;
export type StorageValue<K extends StorageKey> = z.infer<
  (typeof storageSchemas)[K]
>;
