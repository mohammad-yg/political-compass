import Image from 'next/image';
import { FC } from 'react';

import { ResultCardAccordion, ResultContentSection } from '../shared';

import EconomicAxisImage from '@/public/images/economic-axis.png';

type Props = {
  label: string;
  overview: string;
  strengths: string[];
  weaknesses: string[];
};

export const ResultEconomicAxisCard: FC<Props> = ({
  label,
  overview,
  strengths,
  weaknesses,
}) => {
  return (
    <ResultCardAccordion title="محور اقتصادی">
      <Image
        src={EconomicAxisImage}
        alt="background"
        className="w-2/3 mx-auto"
        width={220}
        placeholder="blur"
      />
      <ResultContentSection title={label} paragraphs={[overview]} />
      <ResultContentSection title={'نقاط قوت'} list={strengths} />
      <ResultContentSection title={'نقاط ضعف'} list={weaknesses} />
    </ResultCardAccordion>
  );
};
