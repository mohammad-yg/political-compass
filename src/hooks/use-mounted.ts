import { useEffect, useRef, useState } from 'react';

export const useMountedRef = () => {
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
  }, []);

  return !!mountedRef;
};

export const useMountedState = () => {
  const mounted = useMountedRef();

  const [mountedState, setMountedState] = useState(false);

  useEffect(() => {
    setMountedState(mounted);
  }, [mounted]);

  return mountedState;
};
