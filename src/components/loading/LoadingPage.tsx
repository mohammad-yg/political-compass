'use client';

import clsx from 'clsx';
import { FC } from 'react';

import { useMountedState } from '@/src/hooks/use-mounted';

export const LoadingPage: FC = () => {
  const mounted = useMountedState();

  return (
    <div className="h-full flex items-center justify-center">
      <div
        className={clsx(
          'text-center opacity-0 transition-opacity duration-500',
          mounted && 'opacity-100'
        )}
      >
        <div className="w-12 h-12 border-4 border-black/30 border-t-blue-600 rounded-full animate-spin" />
      </div>
    </div>
  );
};
