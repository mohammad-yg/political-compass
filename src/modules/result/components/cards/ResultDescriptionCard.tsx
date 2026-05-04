import React, { FC } from 'react';

import { ResultCard, ResultContentSection } from '../shared';

import { cn } from '@/src/utils/cn';

type Props = {
  title: string;
  text: string;
  className?: string;
};

export const ResultDescriptionCard: FC<Props> = ({
  title,
  text,
  className,
}) => {
  return (
    <ResultCard title={title} accordionDisabled className={cn(className)}>
      <ResultContentSection paragraphs={[text]} />
    </ResultCard>
  );
};
