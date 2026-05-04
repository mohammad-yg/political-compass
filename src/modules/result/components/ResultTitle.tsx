import { FC } from 'react';

import { ResultCard } from './shared';

type Props = {
  title: string;
};

export const ResultTitle: FC<Props> = ({ title }) => {
  return (
    <ResultCard>
      <h1 className="text-gray-100 text-xl">{title}</h1>
    </ResultCard>
  );
};
