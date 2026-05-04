import { ReactNode } from 'react';

export interface Content {
  title?: string;
  paragraphs?: string[];
  list?: string[];
  startImage?: ReactNode;
  endImage?: ReactNode;
}
