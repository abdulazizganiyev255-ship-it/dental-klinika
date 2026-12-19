export function ToothLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5.5c-1.8-1.8-5.5-2.1-6.7 1.1-1.2 3.1.4 6.2 1.2 9.4.5 2 1.4 4.5 2.7 4.5 1.1 0 1.4-2.8 2.8-2.8s1.7 2.8 2.8 2.8c1.3 0 2.2-2.5 2.7-4.5.8-3.2 2.4-6.3 1.2-9.4-1.2-3.2-4.9-2.9-6.7-1.1z" />
    </svg>
  );
}
