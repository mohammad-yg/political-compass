'use server';

import { cookies } from 'next/headers';

import { LogLevel, LogMetadata } from '../types';
import { validateServerLogArgs } from '../validator';

import { getPinoLogger } from './pino-instance';

export const serverLogger = async (
  level: LogLevel,
  context: string,
  action?: string,
  metadata?: LogMetadata
) => {
  const logSchema = validateServerLogArgs(level, context, action, metadata);
  const clientId =
    (await (await cookies()).get('client_id')?.value) ?? 'UNKNOWN';

  getPinoLogger()[level]({ clientId, ...logSchema });
};
