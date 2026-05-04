import type { Metadata } from 'next';

import { NotFoundContainer } from '../components/not-found';

export const metadata: Metadata = {
  title: 'صفحه یافت نشد | کمپاس سیاسی',
  description:
    'خطای ۴۰۴: صفحه‌ای که به دنبال آن هستید یافت نشد. به صفحه اصلی بازگردید یا آزمون را شروع کنید.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return <NotFoundContainer />;
}
