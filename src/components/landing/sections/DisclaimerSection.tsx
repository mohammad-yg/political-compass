export const DisclaimerSection = () => {
  return (
    <section className="px-4 py-12 bg-blue-50 border-t border-b border-blue-200 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-blue-200 sm:p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 sm:text-2xl">
            <span className="text-blue-600 text-2xl">💡</span>
            نکته مهم
          </h3>

          <div className="space-y-3 text-gray-700 text-sm leading-relaxed sm:text-base sm:space-y-4">
            <p>
              این آزمون یک ابزار ساده برای شناخت تقریبی دیدگاه‌های سیاسی است و
              نمی‌تواند به طور دقیق و کامل باورهای پیچیده سیاسی شما را تعریف
              کند.
            </p>

            <p>
              نتایج این آزمون صرفاً جنبه آموزشی و تقریبی دارد و نباید به عنوان
              یک تحلیل علمی یا روانشناختی دقیق در نظر گرفته شود.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
