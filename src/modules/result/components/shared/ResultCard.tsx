import { FC, PropsWithChildren } from 'react';

import { cn } from '@/src/utils/cn';

type Props = {
  title?: string;
  className?: string;
} & PropsWithChildren;

export const ResultCard: FC<Props> = ({ title, className, children }) => {
  return (
    <>
      <div
        className={cn(
          'flex flex-col prose',
          'p-3 rounded-2xl',
          'bg-gray-900/40 backdrop-blur-xs',
          'shadow-xl ring-1 ring-white/10 ',
          className
        )}
      >
        {title && (
          <div className={cn()}>
            <button
              type="button"
              className={cn(
                'flex w-full items-center justify-between text-start'
              )}
            >
              <h3 className="text-lg mb-0!">{title}</h3>
            </button>
          </div>
        )}

        <div role="region" className={cn('pt-1.5')}>
          <div className={cn('overflow-hidden')}>{children}</div>
        </div>
      </div>
    </>
  );
};
