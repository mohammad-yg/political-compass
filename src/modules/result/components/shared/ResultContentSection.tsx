import { FC } from 'react';

import { Content } from '@/src/types/content';

export const ResultContentSection: FC<Content> = ({
  title,
  paragraphs,
  list,
  startImage,
  endImage,
}) => {
  return (
    <section className="mt-2">
      {startImage}
      {title && <h5>{title}</h5>}
      {paragraphs && (
        <div className="ps-3 mt-0.5">
          {paragraphs.map((paragraph, index) => (
            <p className="mt-0.5 mb-0" key={index}>
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {list && (
        <ul>
          {list.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
      {endImage}
    </section>
  );
};
