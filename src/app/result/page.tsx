'use client';

import { useRouter } from 'next/navigation';

import { ResultContainer } from '@/src/modules/result/ResultContainer';

const ResultPage = () => {
  const router = useRouter();

  return <ResultContainer redirect={router.replace} />;
};

export default ResultPage;
