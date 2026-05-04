import { FC } from 'react';

type Props = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

export const FeatureCard: FC<Props> = ({ icon, title, description }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2 sm:text-xl">
        {title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed sm:text-base">
        {description}
      </p>
    </div>
  );
};
