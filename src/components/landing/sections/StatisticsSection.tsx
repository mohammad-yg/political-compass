import {
  UserGroupIcon,
  CheckCircleIcon,
  ChartBarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

import { StatCard } from '../components/StatCard';

export function StatisticsSection() {
  return (
    <section className="px-4 py-12 bg-white sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <UserGroupIcon className="w-12 h-12 text-indigo-600 mx-auto mb-4 sm:w-16 sm:h-16 sm:mb-6" />

        <h2 className="text-2xl font-bold text-gray-900 mb-4 sm:text-3xl sm:mb-6">
          به جامعه ما بپیوندید
        </h2>

        <p className="text-base text-gray-600 mb-8 sm:text-lg sm:mb-10">
          هزاران نفر تا به حال در این آزمون شرکت کرده‌اند و به ما کمک کرده‌اند
          تا تصویر بهتری از طیف سیاسی جامعه داشته باشیم
        </p>

        <div className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          <StatCard
            icon={<CheckCircleIcon className="w-8 h-8 text-green-600" />}
            label="شرکت‌کننده"
            value="۱۰,۰۰۰+"
          />

          <StatCard
            icon={<ChartBarIcon className="w-8 h-8 text-blue-600" />}
            label="سوال"
            value="۱۲"
          />

          <StatCard
            icon={<ClockIcon className="w-8 h-8 text-purple-600" />}
            label="دقیقه"
            value="۵"
          />
        </div>
      </div>
    </section>
  );
}
