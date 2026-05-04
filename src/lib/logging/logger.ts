import { serverLogger } from './server';
import { Logger } from './types';

export const logger: Logger = {
  debug: (...args) => serverLogger('debug', ...args),
  info: (...args) => serverLogger('info', ...args),
  warn: (...args) => serverLogger('warn', ...args),
  error: (...args) => serverLogger('error', ...args),
};
