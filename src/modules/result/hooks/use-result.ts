import { useEffect, useState } from 'react';

import { Answer } from '../../exam/types';
import { InitResult, QuadrantType, ResultContent } from '../types';

import { Coordinate } from '@/src/types/coordinate-axis.types';

type State =
  | { status: 'idle' }
  | {
      status: 'ready';
      coordinate: Coordinate;
      content: ResultContent;
      shareLink: string;
      quadrant: QuadrantType;
    };

export const useResult = (
  answers: Answer[] | null,
  mounted: boolean,
  initResult: InitResult
) => {
  const [state, setState] = useState<State>({ status: 'idle' });

  useEffect(() => {
    if (answers && mounted)
      initResult(answers).then((result) => {
        console.log({ result });

        if (result.success) {
          setState({ status: 'ready', ...result.data });
        }
      });
  }, [answers, initResult, mounted]);

  return state;
};
