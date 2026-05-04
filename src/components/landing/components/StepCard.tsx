import { FC } from 'react';

type Props = {
  number: string;
  title: string;
  description: string;
};

export const StepCard: FC<Props> = ({ number, title, description }) => {
  return (
    <div className="flex gap-4 items-start bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg sm:w-12 sm:h-12">
        {number}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 sm:text-xl">
          {title}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
};
