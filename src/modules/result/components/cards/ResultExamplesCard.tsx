import { FC } from 'react';

import { ResultCardAccordion, ResultContentSection } from '../shared';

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
    <ResultCardAccordion title="الگوهای مشابه در واقعیت" className={className}>
      <ResultContentSection
        title="دولت های امروزی :"
        paragraphs={similarStatesText}
      />
      <ResultContentSection
        title={'نمونه های تاریخی :'}
        list={historicalExamples}
      />
    </ResultCardAccordion>
  );
};
