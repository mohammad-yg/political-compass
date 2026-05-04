import Image from 'next/image';
import React, { FC } from 'react';

import { ResultCardAccordion, ResultContentSection } from '../shared';

import ImpressiveCharactersImage from '@/public/images/impressive-characters.png';

type Props = {
  alignedTheorists: Array<{ name: string; title: string }>;
  againstTheorists: Array<{ name: string; title: string }>;
  politics: Array<{ name: string; title: string }>;
};

export const ResultImpressiveCharacters: FC<Props> = ({
  alignedTheorists,
  againstTheorists,
  politics,
}) => {
  return (
    <ResultCardAccordion title="شخصیت های تاثیر گذار">
      <Image
        src={ImpressiveCharactersImage}
        alt="background"
        className="w-2/3 mx-auto"
        width={220}
        placeholder="blur"
      />
      <ResultContentSection
        title={'سیاستمداران، مبارزان و ...'}
        list={politics.map((_) => _.name + ' ( ' + _.title + ' )')}
      />
      <ResultContentSection
        title={'متفکرین'}
        list={alignedTheorists.map((_) => _.name + ' ( ' + _.title + ' )')}
      />
      <ResultContentSection
        title={'منتقدین'}
        list={againstTheorists.map((_) => _.name + ' ( ' + _.title + ' )')}
      />
    </ResultCardAccordion>
  );
};
