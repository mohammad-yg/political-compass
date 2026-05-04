'use client';

import { ChevronDownIcon } from '@heroicons/react/16/solid';
import React, { FC, PropsWithChildren, useId } from 'react';

import { useAccordion } from '@/src/hooks';
import { cn } from '@/src/utils/cn';

type Props = {
  title?: string;
  defaultValue?: boolean;
  accordionDisabled?: boolean;
  className?: string;
} & PropsWithChildren;

export const ResultCardAccordion: FC<Props> = ({
  title,
  defaultValue = true,
  accordionDisabled = !title,
  className,
  children,
}) => {
  const componentId = useId();
  const { collapsed, handleToggle } = useAccordion(
    !accordionDisabled && defaultValue
  );

  return (
    <>
      <div
        className={cn(
          'prose',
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
              id={`accordion-header-${componentId}`}
              aria-expanded={!collapsed}
              aria-controls={`accordion-panel-${componentId}`}
              onClick={!accordionDisabled ? handleToggle : undefined}
              className={cn(
                'flex w-full items-center justify-between text-start',
                !accordionDisabled && 'cursor-pointer'
              )}
            >
              <h3 className="text-lg mb-0!">{title}</h3>
              {!accordionDisabled && (
                <ChevronDownIcon
                  className={cn(
                    'size-8 mx-1.5 text-gray-200 transition-transform',
                    !collapsed && 'rotate-180'
                  )}
                  color="currentColor"
                />
              )}
            </button>
          </div>
        )}

        <div
          id={`accordion-panel-${componentId}`}
          role="region"
          aria-labelledby={`accordion-header-${componentId}`}
          className={cn(
            'grid transition-all duration-300 ease-in-out',
            collapsed && 'grid-rows-[0fr] opacity-0',
            !collapsed && 'grid-rows-[1fr] opacity-100 pt-1.5'
          )}
        >
          <div
            className={cn(
              'overflow-hidden',
              !accordionDisabled && 'border-t border-white/50',
              collapsed && 'border-transparent'
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
};
