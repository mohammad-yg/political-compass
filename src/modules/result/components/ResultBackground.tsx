import { FC } from 'react';

import { QuadrantType } from '../types';

type Props = {
  type: QuadrantType;
};

export const ResultBackground: FC<Props> = ({ type }) => {
  return (
    <div
      className="fixed -inset-2 bg-cover bg-center -z-10"
      style={{ backgroundImage: `url(${getBackground(type)})` }}
    ></div>
  );
};

const getBackground = (type: QuadrantType) => {
  switch (type) {
    case 'auth-right':
      return '/images/right-authoritarian.png';
    case 'auth-left':
      return '/images/left-authoritarian.png';
    case 'lib-right':
      return '/images/right-libertarian.png';
    case 'lib-left':
      return '/images/left-libertarian.png';
  }
};
