export function LeafIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M12 3C7 3 3 7 3 12c0 4 3 8 8 9 1-4 2-8 5-11 3-3 7-4 11-5-1-5-5-8-9-8-2 0-4 .5-6 1.5z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M12 3c4 2 7 6 8 11-4 1-8 2-11 5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  )
}
