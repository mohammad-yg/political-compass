import Image from 'next/image';
import { FC } from 'react';

import { ResultCard, ResultContentSection } from '../shared';

import FlagImage from '@/public/images/flag.png';

type Props = {
  className?: string;
  similarStatesText: string[];
  historicalExamples: string[];
};

export const ResultExample: FC<Props> = ({
  similarStatesText,
  historicalExamples,
  className,
}) => {
  return (
    <ResultCard title="الگوهای مشابه در واقعیت" className={className}>
      <ResultContentSection
        title="دولت های امروزی :"
        paragraphs={similarStatesText}
      />
      <ResultContentSection
        title={'نمونه های تاریخی :'}
        list={historicalExamples}
      />
    </ResultCard>
  );
};
