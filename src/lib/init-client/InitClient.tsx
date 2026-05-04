'use client';

import { useEffect } from 'react';

import { logger } from '../logging';

import { getClientInformation } from './client-information';

import { appRegistry } from '@/src/lib/app-registry';

export const InitClient = () => {
  useEffect(() => {
    const storageRepository = appRegistry.storageRepository;
    const isSubmitted = storageRepository.get('clientInfo')?.isSubmitted;

    if (!isSubmitted) {
      const clientInfo = getClientInformation();
      logger
        .info('inti-client', undefined, clientInfo)
        .then(() => {
          storageRepository.set('clientInfo', { isSubmitted: true });
        })
        .catch(() => {});
    }
  }, []);

  return null;
};
