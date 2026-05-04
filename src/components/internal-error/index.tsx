'use client';

import {
  ExclamationTriangleIcon,
  HomeIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { FC } from 'react';

type Props = {
  error?: Error & { digest?: string };
  reset: () => void;
};

export const InternalError: FC<Props> = ({ error, reset }) => {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center">
        {/* Error Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-red-500/20 blur-2xl rounded-full"></div>
            <ExclamationTriangleIcon className="relative h-24 w-24 sm:h-32 sm:w-32 text-red-500" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-6xl sm:text-7xl font-bold text-red-600 mb-4">
          خطا
        </h1>

        {/* Error Message */}
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-800 mb-3">
          مشکلی پیش آمده
        </h2>

        <p className="text-slate-600 mb-8 leading-relaxed">
          متأسفانه در پردازش درخواست شما خطایی رخ داده است.
          <br />
          لطفاً دوباره تلاش کنید یا به صفحه اصلی بازگردید.
        </p>

        {/* Error Details (Development only) */}
        {process.env.NODE_ENV === 'development' && error?.message && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-right">
            <p className="text-sm text-red-800 font-mono break-all">
              {error.message}
            </p>
            {error.digest && (
              <p className="text-xs text-red-600 mt-2">
                Digest: {error.digest}
              </p>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg shadow-blue-600/30"
          >
            <ArrowPathIcon className="h-5 w-5" />
            تلاش مجدد
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors duration-200 border-2 border-slate-200"
          >
            <HomeIcon className="h-5 w-5" />
            بازگشت به صفحه اصلی
          </Link>
        </div>

        {/* Help Text */}
        <p className="mt-8 text-sm text-slate-500">
          اگر مشکل ادامه دارد، لطفاً با پشتیبانی تماس بگیرید.
        </p>
      </div>
    </div>
  );
};
