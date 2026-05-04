import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

import paths from '@/src/lib/paths';

export const NotFoundContainer = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-indigo-600 mb-4">۴۰۴</h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-4 sm:text-4xl">
            صفحه مورد نظر یافت نشد
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد یا حذف شده است
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href={paths.landing}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <HomeIcon className="w-5 h-5" />
            بازگشت به صفحه اصلی
          </Link>

          <Link
            href={paths.exam}
            className="inline-flex items-center gap-2 bg-white text-indigo-600 border-2 border-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
          >
            شروع آزمون
            <ArrowLeftIcon className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
