import { FC } from 'react';

import { QuadrantType } from '../types';

type Props = {
  type: QuadrantType;
  useAbsoluteUrl?: boolean;
};

export const ResultBackground: FC<Props> = ({
  type,
  useAbsoluteUrl = false,
}) => {
  return (
    <div
      className="fixed -inset-2 bg-cover bg-center -z-10"
      style={{ backgroundImage: `url(${getBackground(type, useAbsoluteUrl)})` }}
    ></div>
  );
};

const getBackground = (type: QuadrantType, useAbsoluteUrl: boolean) => {
  const basePath = useAbsoluteUrl ? process.env.NEXT_PUBLIC_URL_BASE : '';

  switch (type) {
    case 'auth-right':
      return `${basePath}/images/right-authoritarian.png`;
    case 'auth-left':
      return `${basePath}/images/left-authoritarian.png`;
    case 'lib-right':
      return `${basePath}/images/right-libertarian.png`;
    case 'lib-left':
      return `${basePath}/images/left-libertarian.png`;
    default:
      return '';
  }
};
