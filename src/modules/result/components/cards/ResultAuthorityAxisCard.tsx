import Image from 'next/image';
import { FC } from 'react';

import { ResultCard, ResultContentSection } from '../shared';

import SocialAxisImage from '@/public/images/social-axis.png';

type Props = {
  label: string;
  overview: string;
  strengths: string[];
  weaknesses: string[];
};

export const ResultAuthorityAxisCard: FC<Props> = ({
  label,
  overview,
  strengths,
  weaknesses,
}) => {
  return (
    <ResultCard title="محور اقتدار">
      <Image
        src={SocialAxisImage}
        alt="background"
        className="w-2/3 mx-auto"
        width={220}
        placeholder="blur"
      />
      <ResultContentSection title={label} paragraphs={[overview]} />
      <ResultContentSection title={'نقاط قوت'} list={strengths} />
      <ResultContentSection title={'نقاط ضعف'} list={weaknesses} />
    </ResultCard>
  );
};
