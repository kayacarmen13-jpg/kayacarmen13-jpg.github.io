export default function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <circle cx="100" cy="100" r="64" />
      <circle cx="100" cy="100" r="57" />
      <ellipse cx="100" cy="100" rx="26" ry="83" transform="rotate(45 100 100)" />
      <ellipse cx="100" cy="100" rx="26" ry="83" transform="rotate(-45 100 100)" />
      <path d="M100 7v186M7 100h186M100 65l8 27 27 8-27 8-8 27-8-27-27-8 27-8Z" />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
    </svg>
  );
}
