import { useEffect, useState } from 'react';

import { GetStoredState } from '../types';

type State = { status: 'idle' } | ReturnType<GetStoredState>;

export const useClientAnswers = (getStoredState: GetStoredState) => {
  const [state, setState] = useState<State>({ status: 'idle' });

  useEffect(() => {
    setState(getStoredState());
  }, [getStoredState]);

  return state;
};
