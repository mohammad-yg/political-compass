import React, { FC } from 'react';

import { ResultCard } from './shared';

import { Coordinate } from '@/src/types/coordinate-axis.types';
import { cn } from '@/src/utils/cn';

type Props = {
  coordinate: Coordinate;
  className?: string;
};

export const ResultCompass: FC<Props> = ({ coordinate, className }) => {
  return (
    <ResultCard className={cn(className)}>
      <div className="w-full aspect-square relative overflow-hidden text-white">
        <svg className="w-full" viewBox="0 0 500 500">
          <defs>
            <marker
              id="arrow"
              markerWidth="10"
              markerHeight="10"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
            </marker>
            <marker
              id="arrow-neg"
              markerWidth="10"
              markerHeight="10"
              refX="0"
              refY="3"
              orient="auto"
            >
              <path d="M6,0 L0,3 L6,6 Z" fill="currentColor" />
            </marker>
          </defs>

          <circle
            id="point"
            cx={250 + coordinate.x * 18}
            cy={250 - coordinate.y * 18}
            r="8"
            fill="red"
          />
          <g stroke="currentColor" strokeDasharray="4,4">
            <line x1="100" y1="65" x2="100" y2="435" />
            <line x1="150" y1="65" x2="150" y2="435" />
            <line x1="200" y1="65" x2="200" y2="435" />
            <line x1="300" y1="65" x2="300" y2="435" />
            <line x1="350" y1="65" x2="350" y2="435" />
            <line x1="400" y1="65" x2="400" y2="435" />
            <line x1="65" y1="100" x2="435" y2="100" />
            <line x1="65" y1="150" x2="435" y2="150" />
            <line x1="65" y1="200" x2="435" y2="200" />
            <line x1="65" y1="300" x2="435" y2="300" />
            <line x1="65" y1="350" x2="435" y2="350" />
            <line x1="65" y1="400" x2="435" y2="400" />
          </g>

          <line
            x1="50"
            y1="250"
            x2="450"
            y2="250"
            stroke="currentColor"
            strokeWidth="2"
            markerStart="url(#arrow-neg)"
            markerEnd="url(#arrow)"
          />
          <text
            x={25}
            y={251}
            textAnchor="middle"
            fontSize="16"
            fill="currentColor"
          >
            چپ
          </text>
          <text
            x={475}
            y={251}
            textAnchor="middle"
            fontSize="16"
            fill="currentColor"
          >
            راست
          </text>

          <line
            x1="250"
            y1="40"
            x2="250"
            y2="460"
            stroke="currentColor"
            strokeWidth="2"
            markerStart="url(#arrow-neg)"
            markerEnd="url(#arrow)"
          />
          <text
            x={250}
            y={23}
            textAnchor="middle"
            fontSize="16"
            fill="currentColor"
          >
            اقتدارگرا
          </text>
          <text
            x={250}
            y={480}
            textAnchor="middle"
            fontSize="16"
            fill="currentColor"
          >
            آزادی خواه
          </text>
          <g stroke="currentColor">
            <line x1="100" y1="245" x2="100" y2="255" />
            <line x1="150" y1="245" x2="150" y2="255" />
            <line x1="200" y1="245" x2="200" y2="255" />
            <line x1="300" y1="245" x2="300" y2="255" />
            <line x1="350" y1="245" x2="350" y2="255" />
            <line x1="400" y1="245" x2="400" y2="255" />
          </g>

          <g stroke="currentColor">
            <line x1="245" y1="100" x2="255" y2="100" />
            <line x1="245" y1="150" x2="255" y2="150" />
            <line x1="245" y1="200" x2="255" y2="200" />
            <line x1="245" y1="300" x2="255" y2="300" />
            <line x1="245" y1="350" x2="255" y2="350" />
            <line x1="245" y1="400" x2="255" y2="400" />
          </g>
        </svg>
      </div>
    </ResultCard>
  );
};
