export default function Badge({ children, variant = 'primary', className = '' }) {
  const baseClasses = 'text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 flex items-center justify-center';
  
  const variants = {
    primary: 'bg-[var(--color-primary-light)] text-[var(--color-primary)]',
    commercial: 'bg-amber-400/12 text-amber-700',
    dark: 'bg-black/5 text-gray-500',
  };

  return (
    <span className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  );
}
