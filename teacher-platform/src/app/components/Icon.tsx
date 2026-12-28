import type { ReactNode } from 'react';

export type IconName =
  | 'island'
  | 'dashboard'
  | 'classes'
  | 'students'
  | 'tests'
  | 'bank'
  | 'transfer'
  | 'questions'
  | 'topics'
  | 'ready'
  | 'explanation'
  | 'search'
  | 'add'
  | 'download'
  | 'upload'
  | 'preview'
  | 'edit'
  | 'delete'
  | 'reset'
  | 'back'
  | 'up'
  | 'down'
  | 'close';

const ICONS: Record<IconName, ReactNode> = {
  island: <><path d="M3 17.5h18" /><path d="m5 15.5 2-4 3.2 2 2.2-5 3.3 2.5 2.3 4.5" /><path d="M6 20c1.2-.8 2.4-.8 3.6 0 1.2.8 2.4.8 3.6 0 1.2-.8 2.4-.8 3.6 0 1.2.8 2.4.8 3.6 0" /></>,
  dashboard: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="4.5" rx="1.5" /><rect x="13.5" y="10.5" width="7" height="10" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  classes: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19.5c0-3 2.5-5.2 5.5-5.2s5.5 2.2 5.5 5.2" /><path d="M16 5.4a3 3 0 0 1 0 5.8" /><path d="M17.5 14.7c1.8.7 3 2.4 3 4.8" /></>,
  students: <><circle cx="12" cy="8" r="3.4" /><path d="M5 20c0-3.4 3-5.8 7-5.8s7 2.4 7 5.8" /></>,
  tests: <><path d="M9 4H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" /><rect x="9" y="2.5" width="6" height="3" rx="1" /><path d="M8.5 10.5h7M8.5 14h7M8.5 17.5h4" /></>,
  bank: <><path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z" /><path d="M5 4.5v12a3 3 0 0 0 3 3" /><path d="M9 8h6M9 11.5h6" /></>,
  transfer: <><path d="M4 8h14" /><path d="m14 4 4 4-4 4" /><path d="M20 16H6" /><path d="m10 12-4 4 4 4" /></>,
  questions: <><path d="M5 4.5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" /><path d="M7.5 9h9M7.5 12.5h9M7.5 16h5" /></>,
  topics: <><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5v3M20.5 12h-3M12 20.5v-3M3.5 12h3" /><circle cx="12" cy="12" r="2.5" /></>,
  ready: <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16.5 9" /></>,
  explanation: <><path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" /><path d="M8 10h8M8 13.5h5" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4.2 4.2" /></>,
  add: <><path d="M12 5v14M5 12h14" /></>,
  download: <><path d="M12 3.5v11" /><path d="m7.5 10 4.5 4.5 4.5-4.5" /><path d="M5 17.5v3h14v-3" /></>,
  upload: <><path d="M12 16V5" /><path d="m7.5 9.5 4.5-4.5 4.5 4.5" /><path d="M5 17.5v3h14v-3" /></>,
  preview: <><path d="M2.8 12s3.2-6 9.2-6 9.2 6 9.2 6-3.2 6-9.2 6-9.2-6-9.2-6Z" /><circle cx="12" cy="12" r="2.6" /></>,
  edit: <><path d="m14.5 5 4.5 4.5" /><path d="m4 20 4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z" /></>,
  delete: <><path d="M4.5 7h15M9 7V4.5h6V7M7 7l.8 13h8.4L17 7M10 10.5v6M14 10.5v6" /></>,
  reset: <><path d="M4.5 10a7.5 7.5 0 1 1 .7 5.7" /><path d="M4.5 4.5v5h5" /></>,
  back: <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>,
  up: <><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></>,
  down: <><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></>,
  close: <><path d="m6 6 12 12M18 6 6 18" /></>,
};

interface IconProps {
  name: IconName;
  className?: string;
}

/** Draws a small product icon with the same line style in every screen. */
export function Icon({ name, className = '' }: IconProps) {
  return (
    <svg
      className={`icon icon-${name}${className ? ` ${className}` : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}
