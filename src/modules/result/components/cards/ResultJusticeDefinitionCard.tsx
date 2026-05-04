import Image from 'next/image';
import { FC } from 'react';

import { ResultCard, ResultContentSection } from '../shared';

import JusticeImage from '@/public/images/justice.png';

type Props = {
  className?: string;
  definition: string;
};

export const ResultJusticeDefinitionCard: FC<Props> = ({
  definition,
  className,
}) => {
  return (
    <ResultCard className={className} title="عدالت">
      <Image
        src={JusticeImage}
        alt="background"
        className="w-2/5 mx-auto"
        width={150}
        placeholder="blur"
      />
      <ResultContentSection
        title="در این نگاه عدالت چگونه تعریف میشود ؟"
        paragraphs={[definition]}
      />
    </ResultCard>
  );
};
