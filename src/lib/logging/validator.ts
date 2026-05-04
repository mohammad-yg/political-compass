import z from 'zod';

import { LogLevel, LogMetadata } from './types';

const MAX_METADATA_SIZE = 1024; // 1KB
const MAX_METADATA_KEYS = 64;
const MAX_METADATA_DEPTH = 3;

// Helper function to validate object depth
function validateObjectDepth(
  obj: unknown,
  maxDepth: number,
  currentDepth = 1
): boolean {
  if (typeof obj !== 'object' || obj === null) return true;
  if (currentDepth > maxDepth) return false;

  return Object.values(obj).every((value) =>
    validateObjectDepth(value, maxDepth, currentDepth + 1)
  );
}

// Helper function to count keys recursively
function countKeys(obj: unknown): number {
  if (typeof obj !== 'object' || obj === null) return 0;

  let count = Object.keys(obj).length;
  Object.values(obj).forEach((value) => {
    if (typeof value === 'object' && value !== null) {
      count += countKeys(value);
    }
  });

  return count;
}

// Schema
const logSchema = z.object({
  level: z.enum(['info', 'warn', 'error', 'debug']),
  context: z.string().min(1).max(64),
  action: z.string().max(128).optional(),
  metadata: z
    .unknown()
    .optional()
    .refine(
      (data) => {
        if (!data) return true;

        return typeof data === 'object';
      },
      { message: `type of the metadata should be an object` }
    )
    .refine(
      (data) => {
        if (!data) return true;
        console.log({ data });
        const size = JSON.stringify(data).length;
        return size <= MAX_METADATA_SIZE;
      },
      { message: `Metadata size must not exceed ${MAX_METADATA_SIZE} bytes` }
    )
    .refine(
      (data) => {
        if (!data) return true;
        return countKeys(data) <= MAX_METADATA_KEYS;
      },
      {
        message: `Metadata must not have more than ${MAX_METADATA_KEYS} keys (including nested)`,
      }
    )
    .refine(
      (data) => {
        if (!data) return true;
        return validateObjectDepth(data, MAX_METADATA_DEPTH);
      },
      {
        message: `Metadata nesting depth must not exceed ${MAX_METADATA_DEPTH} levels`,
      }
    ),
});

export const validateServerLogArgs = (
  level: LogLevel,
  context: string,
  action?: string,
  metadata?: LogMetadata
) => logSchema.parse({ level, context, action, metadata });
