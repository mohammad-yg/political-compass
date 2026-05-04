import {
  LightBulbIcon,
  ChartBarIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

import { FeatureCard } from '../components/FeatureCard';

export const FeaturesSection = () => {
  return (
    <section className="px-4 py-12 bg-white sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8 sm:text-3xl sm:mb-12">
          چرا این آزمون؟
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <FeatureCard
            icon={<LightBulbIcon className="w-8 h-8 text-indigo-600" />}
            title="افزایش آگاهی"
            description="دیدگاه‌های سیاسی مختلف را بهتر بشناسید و جایگاه خود را در طیف سیاسی پیدا کنید"
          />

          <FeatureCard
            icon={<ChartBarIcon className="w-8 h-8 text-indigo-600" />}
            title="تحلیل آماری"
            description="پاسخ‌های شما به صورت ناشناس و تجمیع‌شده، به تحلیل روندهای اجتماعی جامعه کمک می‌کند"
          />

          <FeatureCard
            icon={<ShieldCheckIcon className="w-8 h-8 text-indigo-600" />}
            title="کاملاً بی‌طرف"
            description="این پروژه مستقل است و هیچ وابستگی سیاسی یا اسپانسر خاصی ندارد"
          />
        </div>
      </div>
    </section>
  );
};
