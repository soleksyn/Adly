import { forwardRef } from 'react';

const Select = forwardRef(({ className = '', hasError, children, ...props }, ref) => {
  const baseClasses = 'w-full px-4 py-2.5 rounded-[14px] text-sm focus:outline-none transition-all bg-white border cursor-pointer';
  const borderClass = hasError ? 'border-red-400' : 'border-[var(--color-primary-border)] hover:border-[var(--color-primary)]';
  
  return (
    <select
      ref={ref}
      className={`${baseClasses} ${borderClass} ${className}`}
      {...props}
    >
      {children}
    </select>
  );
});

Select.displayName = 'Select';

export default Select;
