'use client';

import { useRouter } from 'next/navigation';

import { ExamContainer } from '@/src/modules/exam';

const ExamPage = () => {
  const router = useRouter();
  return <ExamContainer redirect={(path: string) => router.push(path)} />;
};

export default ExamPage;
