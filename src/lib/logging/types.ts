type Log = (
  context: string,
  action?: string,
  metadata?: object
) => Promise<void>;

export interface Logger {
  debug: Log;
  info: Log;
  warn: Log;
  error: Log;
}

export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export type LogMetadata = object;
