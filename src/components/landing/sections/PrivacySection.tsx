import { ShieldCheckIcon } from '@heroicons/react/24/outline';

export const PrivacySection = () => {
  return (
    <section className="px-4 py-12 bg-indigo-600 text-white sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-4 sm:mb-6">
          <ShieldCheckIcon className="w-12 h-12 sm:w-16 sm:h-16" />
        </div>

        <h2 className="text-2xl font-bold mb-4 sm:text-3xl sm:mb-6">
          حریم خصوصی شما مهم است
        </h2>

        <p className="text-base leading-relaxed text-indigo-50 sm:text-lg">
          هیچ اطلاعات شخصی‌ای ذخیره نمی‌شود. پاسخ‌های شما کاملاً ناشناس و فقط
          برای تحلیل آماری استفاده می‌شود.
        </p>
      </div>
    </section>
  );
};
