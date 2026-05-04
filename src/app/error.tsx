'use client';

import { InternalError } from '@/src/components/internal-error';

type Props = {
  error?: Error & { digest?: string };
  reset: () => void;
};

const InternalErrorPage = (props: Props) => {
  return <InternalError error={props.error} reset={props.reset} />;
};

export default InternalErrorPage;
