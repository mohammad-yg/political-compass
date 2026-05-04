import { Answer } from '@/src/modules/exam/types';

const COORDINATE_PATTERN = /^R|L|T|B:[0-9]+(\.[0-9]+)?$/;

export const calculateAverageCoordinate = (answers: Answer[]) => {
  const xValues: number[] = [];
  const yValues: number[] = [];

  answers.forEach((answer) => {
    if (!COORDINATE_PATTERN.test(answer.value)) {
      return;
    }

    const [axis, valueStr] = answer.value.trim().split(':');
    const normalizedAxis = axis.toUpperCase();
    const numericValue = Number(valueStr);

    if (normalizedAxis === 'R') {
      xValues.push(numericValue);
    } else if (normalizedAxis === 'L') {
      xValues.push(-numericValue);
    } else if (normalizedAxis === 'T') {
      yValues.push(numericValue);
    } else if (normalizedAxis === 'B') {
      yValues.push(-numericValue);
    }
  });

  const xAverage =
    xValues.length > 0
      ? xValues.reduce((sum, val) => sum + val, 0) / xValues.length
      : 0;

  const yAverage =
    yValues.length > 0
      ? yValues.reduce((sum, val) => sum + val, 0) / yValues.length
      : 0;

  // Normalize to -10 to +10 range (adjust based on your scoring system)
  const x = Math.max(-10, Math.min(10, xAverage));
  const y = Math.max(-10, Math.min(10, yAverage));

  return [x, y];
};
