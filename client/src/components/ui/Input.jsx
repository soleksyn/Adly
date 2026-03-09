import { forwardRef } from 'react';

const Input = forwardRef(({ className = '', hasError, ...props }, ref) => {
  const baseClasses = 'w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-white border';
  const borderClass = hasError ? 'border-red-400' : 'border-[var(--color-primary-border)] hover:border-[var(--color-primary)]';
  
  return (
    <input
      ref={ref}
      className={`${baseClasses} ${borderClass} ${className}`}
      {...props}
    />
  );
});

Input.displayName = 'Input';

export default Input;
