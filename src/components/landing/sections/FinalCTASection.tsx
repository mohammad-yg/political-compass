import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

import paths from '@/src/lib/paths';

export const FinalCTASection = () => {
  return (
    <section className="px-4 py-12 bg-linear-to-b from-indigo-600 to-indigo-700 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4 sm:text-3xl lg:text-4xl sm:mb-6">
          آماده‌اید جایگاه سیاسی خود را کشف کنید؟
        </h2>

        <p className="text-base text-indigo-100 mb-8 sm:text-lg sm:mb-10">
          فقط چند دقیقه وقت می‌برد و کاملاً رایگان است
        </p>

        <Link
          href={paths.exam}
          className="inline-flex items-center gap-2 bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl text-base sm:text-lg sm:px-8 sm:py-4"
        >
          همین الان شروع کنید
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};
