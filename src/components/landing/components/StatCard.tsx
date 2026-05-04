import { FC } from 'react';

type Props = {
  icon: React.ReactNode;
  label: string;
  value: string;
};

export const StatCard: FC<Props> = ({ icon, label, value }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-center mb-3">{icon}</div>
      <div className="text-2xl font-bold text-gray-900 mb-1 sm:text-3xl">
        {value}
      </div>
      <div className="text-sm text-gray-600 sm:text-base">{label}</div>
    </div>
  );
};
