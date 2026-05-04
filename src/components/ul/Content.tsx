import { FC, PropsWithChildren } from 'react';

import { cn } from '@/src/utils/cn';

export const Content: FC<{ className?: string } & PropsWithChildren> = ({
  className,
  children,
}) => {
  return <div className={cn('prose', className)}>{children}</div>;
};
