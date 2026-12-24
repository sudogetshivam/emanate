export default function Logo({ variant = 'dark', size = 'md', className = '' }) {
  const colorClass =
    variant === 'current'
      ? 'text-current'
      : variant === 'light'
        ? 'text-white'
        : 'text-ink';

  const sizeMap = {
    sm: {
      cloudWidth: 'w-9',
      text: 'text-[1.15rem] tracking-[0.14em]',
      gap: 'gap-0.5',
    },
    md: {
      cloudWidth: 'w-11',
      text: 'text-[1.35rem] tracking-[0.16em]',
      gap: 'gap-0.5',
    },
    lg: {
      cloudWidth: 'w-16 sm:w-20',
      text: 'text-[2.1rem] sm:text-[2.75rem] tracking-[0.18em]',
      gap: 'gap-1.5',
    },
  };

  const styles = sizeMap[size] || sizeMap.md;

  return (
    <span
      className={`inline-flex flex-col items-center leading-none select-none ${styles.gap} ${colorClass} ${className}`}
      aria-label="EMA-nate"
    >
      {/* Thin single-line cloud mark */}
      <svg
        viewBox="0 0 64 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${styles.cloudWidth} h-auto`}
        aria-hidden="true"
      >
        <path
          d="M14.5 22H49.5C54.7467 22 59 18.4183 59 14C59 9.898 55.34 6.516 50.62 6.05C49.02 3.105 45.43 1 41.2 1C37.41 1 34.09 2.688 32.3 5.28C30.86 4.465 29.11 4 27.2 4C22.43 4 18.46 7.04 17.34 11.09C16.43 10.71 15.42 10.5 14.35 10.5C9.738 10.5 6 13.074 6 16.25C6 19.426 9.738 22 14.5 22Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Brand wordmark */}
      <span className={`font-serif font-normal whitespace-nowrap ${styles.text}`}>
        EMA<span className="inline-block mx-[0.04em] opacity-80">-</span>nate
      </span>
    </span>
  );
}
