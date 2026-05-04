'use client';

import * as React from 'react';

import { cn } from '@/src/utils/cn';

type RadioGroupContextType = {
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
};

const RadioGroupContext = React.createContext<RadioGroupContextType>({});

interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  name?: string;
  onChange?: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}

export function RadioGroup({
  value,
  defaultValue,
  name,
  onChange,
  className,
  children,
}: RadioGroupProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue);

  const currentValue = value ?? internalValue;

  const handleChange = (val: string) => {
    if (value === undefined) {
      setInternalValue(val);
    }
    onChange?.(val);
  };

  return (
    <RadioGroupContext.Provider
      value={{ value: currentValue, onChange: handleChange, name }}
    >
      <div className={cn('flex flex-col gap-3', className)}>{children}</div>
    </RadioGroupContext.Provider>
  );
}

interface RadioItemProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
}

export function RadioItem({
  value,
  className,
  children,
  ...props
}: RadioItemProps) {
  const ctx = React.useContext(RadioGroupContext);

  const checked = ctx.value === value;

  return (
    <label
      className={cn(
        'flex items-center gap-3 cursor-pointer rounded-md border border-border p-3 select-none transition-colors shadow-md',
        checked && 'bg-primary text-white',
        className
      )}
    >
      <span className="relative flex items-center justify-center">
        <input
          type="radio"
          name={ctx.name}
          checked={checked}
          onChange={() => ctx.onChange?.(value)}
          className="sr-only"
          {...props}
        />
        <span
          className={cn(
            'h-4 w-4 rounded-full border border-border flex items-center justify-center transition-colors',
            checked && 'border-white'
          )}
        >
          {checked && <span className="h-2 w-2 rounded-full bg-white" />}
        </span>
      </span>
      {children}
    </label>
  );
}
