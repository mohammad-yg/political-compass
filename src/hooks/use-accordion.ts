import { useState } from 'react';

export const useAccordion = (initialValue: boolean = false) => {
  const [collapsed, setCollapsed] = useState(initialValue);

  const handleToggle = () => {
    setCollapsed((prev) => !prev);
  };

  return {
    collapsed,
    handleToggle,
  };
};
