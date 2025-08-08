import type { SVGProps } from 'react';

export function PotatoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15.3 6.3a2.4 2.4 0 0 1 3.4 3.4C18.2 10.2 17 11.2 16 12s-2.1.8-2.8.3c-.8-.5-1-1.6-.2-2.4s1.6-1 2.4-.2Z" />
      <path d="m9.4 12.2-2.8 2.8C5.2 16.4 5 18 6.3 19.3s2.8.8 4.2-.6l2.8-2.8" />
      <path d="M12.4 12.8a3.3 3.3 0 0 1-3.2-4.4 3.3 3.3 0 0 1 4.4 3.2" />
      <path d="M8.2 16.2c-1.8-1.8-1.2-4.6 1.4-7.2S14 7.2 15.8 9" />
      <path d="M15.2 15.2c-1.8-1.8-1.2-4.6 1.4-7.2S21 6.2 22.8 8" />
    </svg>
  );
}

export function ConfusedRobotIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v-2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2" />
      <path d="M15 17v-2" />
      <path d="M9 17v-2" />
      <circle cx="12" cy="14" r="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="m14.2 3.8 2.5 2.5" />
      <path d="m16.8 6.2-2.5-2.5" />
    </svg>
  );
}
