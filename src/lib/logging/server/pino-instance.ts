import pino from 'pino';

let loggerInstance: pino.Logger | null = null;

export const getPinoLogger = (): pino.Logger => {
  if (!loggerInstance) {
    const isDev = process.env.NODE_ENV === 'development';

    loggerInstance = pino({
      level: process.env.LOG_LEVEL || 'info',
      formatters: {
        level: (label) => {
          return { level: label };
        },
      },
      timestamp: pino.stdTimeFunctions.isoTime,

      ...(isDev && {
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        },
      }),
    });
  }

  return loggerInstance;
};
