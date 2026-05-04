import { ArrowLeftIcon, ClockIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

import paths from '@/src/lib/paths';

export function HeroSection() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:text-4xl lg:text-5xl">
          قطب نمای سیاسی ایران
        </h1>

        <p className="text-base text-gray-700 mb-3 leading-relaxed sm:text-lg lg:text-xl">
          جایگاه سیاسی خود را بشناسید و به افزایش آگاهی سیاسی جامعه کمک کنید
        </p>

        <p className="text-sm text-gray-600 mb-6 sm:text-base lg:text-lg">
          آیا دیدگاه‌های شما چپ‌گرا است یا راست‌گرا؟ آزادی‌خواه یا محافظه‌کار؟
        </p>

        <div className="flex flex-col items-center gap-3 sm:gap-4">
          <Link
            href={paths.exam}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl text-base sm:text-lg sm:px-8 sm:py-4"
          >
            شروع آزمون
            <ArrowLeftIcon className="w-5 h-5" />
          </Link>

          <div className="flex items-center gap-2 text-gray-500 text-sm sm:text-base">
            <ClockIcon className="w-5 h-5" />
            <span>فقط ۵ دقیقه زمان می‌برد</span>
          </div>
        </div>
      </div>
    </section>
  );
}
