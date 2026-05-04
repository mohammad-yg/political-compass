import { StepCard } from '../components/StepCard';

export const HowItWorksSection = () => {
  return (
    <section className="px-4 py-12 bg-gray-50 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 sm:text-3xl sm:mb-6">
          چگونه کار می‌کند؟
        </h2>

        <p className="text-base text-gray-600 mb-8 sm:text-lg sm:mb-12">
          با پاسخ به سوالات، دیدگاه‌های مختلف سیاسی را بهتر درک کنید
        </p>

        <div className="grid gap-6 text-right sm:gap-8">
          <StepCard
            number="۱"
            title="پاسخ به سوالات"
            description="به سوالات مختلف درباره موضوعات اجتماعی، اقتصادی و سیاسی پاسخ دهید"
          />

          <StepCard
            number="۲"
            title="تحلیل نتایج"
            description="بر اساس پاسخ‌های شما، جایگاه تقریبی شما در طیف سیاسی محاسبه می‌شود"
          />

          <StepCard
            number="۳"
            title="مشاهده نتیجه"
            description="نتیجه را به صورت نمودار و توضیحات مشاهده کنید و با دیگران مقایسه کنید"
          />
        </div>
      </div>
    </section>
  );
};
