export default function Button({ children, variant = 'primary', className = '', loading, disabled, ...props }) {
  const baseClasses = 'px-5 py-2.5 rounded-[20px] font-medium transition-all transition-opacity cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5';
  
  const variants = {
    primary: 'bg-[var(--color-primary)] text-white hover:opacity-90',
    outline: 'border border-[var(--color-primary-border)] text-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary-light)]',
    danger: 'bg-red-50 text-red-500 hover:bg-red-100',
    ghost: 'text-gray-500 bg-gray-100 hover:bg-gray-200',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant] || variants.primary} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
