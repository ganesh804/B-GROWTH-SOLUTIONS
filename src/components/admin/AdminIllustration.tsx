import React from 'react';

export type IllustrationName =
  | 'revenue'
  | 'projects'
  | 'clients'
  | 'tasks'
  | 'media'
  | 'content'
  | 'portal'
  | 'deals'
  | 'timesheet'
  | 'websites'
  | 'design'
  | 'video';

export default function AdminIllustration({
  name,
  className = 'w-12 h-12',
}: {
  name: IllustrationName;
  className?: string;
}) {
  return (
    <div
      className={`${className} rounded-2xl bg-gradient-to-br from-[#EEF4FF] via-[#F5F8FF] to-white border border-blue-100/90 shadow-[0_6px_16px_rgba(24,83,207,0.08)] flex items-center justify-center flex-shrink-0 p-2`}
    >
      {name === 'revenue' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="revGrad" x1="4" y1="6" x2="36" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B76EA" />
              <stop offset="1" stopColor="#1853CF" />
            </linearGradient>
          </defs>
          <rect x="5" y="10" width="28" height="22" rx="6" fill="url(#revGrad)" />
          <rect x="8" y="7" width="22" height="6" rx="3" fill="#93C5FD" />
          <rect x="22" y="17" width="13" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.95" />
          <circle cx="26.5" cy="21" r="2" fill="#1853CF" />
          <circle cx="14" cy="21" r="4" fill="#60A5FA" fillOpacity="0.45" />
        </svg>
      )}

      {name === 'projects' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="projGrad" x1="4" y1="8" x2="36" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F8BFF" />
              <stop offset="1" stopColor="#1853CF" />
            </linearGradient>
          </defs>
          <path d="M5 12C5 9.23858 7.23858 7 10 7H15.5L18.5 11H31C33.7614 11 36 13.2386 36 16V29C36 31.7614 33.7614 34 31 34H10C7.23858 34 5 31.7614 5 29V12Z" fill="url(#projGrad)" />
          <rect x="9" y="15" width="22" height="14" rx="3.5" fill="#FFFFFF" fillOpacity="0.92" />
          <rect x="12.5" y="19" width="10" height="2.5" rx="1.25" fill="#1853CF" />
          <rect x="12.5" y="23.5" width="15" height="2" rx="1" fill="#93C5FD" />
        </svg>
      )}

      {name === 'clients' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="cliGrad" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B76EA" />
              <stop offset="1" stopColor="#1853CF" />
            </linearGradient>
          </defs>
          <circle cx="26" cy="14" r="5" fill="#93C5FD" />
          <path d="M19 31C19 26.5817 22.134 23 26 23C29.866 23 33 26.5817 33 31" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" />
          <circle cx="15" cy="13" r="6" fill="url(#cliGrad)" />
          <path d="M6 32C6 26.4772 10.0294 22 15 22C19.9706 22 24 26.4772 24 32V33H6V32Z" fill="url(#cliGrad)" />
        </svg>
      )}

      {name === 'tasks' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="taskGrad" x1="6" y1="6" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B76EA" />
              <stop offset="1" stopColor="#1853CF" />
            </linearGradient>
          </defs>
          <rect x="7" y="7" width="26" height="28" rx="6" fill="url(#taskGrad)" />
          <rect x="14" y="4" width="12" height="5" rx="2.5" fill="#93C5FD" />
          <rect x="11" y="14" width="18" height="16" rx="3" fill="#FFFFFF" fillOpacity="0.95" />
          <path d="M15 21.5L18.2 24.5L25 18" stroke="#10B981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {name === 'media' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <rect x="5" y="7" width="30" height="26" rx="6" fill="#1853CF" />
          <circle cx="14" cy="15.5" r="3" fill="#FDE68A" />
          <path d="M8 29L16.5 19.5L23 26L27.5 21.5L33 29H8Z" fill="#93C5FD" />
          <path d="M18 29L26 20L33 29H18Z" fill="#FFFFFF" fillOpacity="0.9" />
        </svg>
      )}

      {name === 'content' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <rect x="7" y="6" width="22" height="28" rx="5" fill="#1853CF" />
          <rect x="11" y="12" width="14" height="2.5" rx="1.25" fill="#FFFFFF" />
          <rect x="11" y="17" width="10" height="2.5" rx="1.25" fill="#93C5FD" />
          <rect x="11" y="22" width="12" height="2.5" rx="1.25" fill="#93C5FD" />
          <path d="M23 28L33 18L36 21L26 31L22 32L23 28Z" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      )}

      {name === 'portal' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <path d="M20 4L33 9.5V19C33 27.5 27.3 34.4 20 36.5C12.7 34.4 7 27.5 7 19V9.5L20 4Z" fill="#1853CF" />
          <path d="M20 9L28 12.5V19C28 24.5 24.4 29.2 20 30.8C15.6 29.2 12 24.5 12 19V12.5L20 9Z" fill="#60A5FA" fillOpacity="0.45" />
          <path d="M16 19.5L18.8 22.3L24.5 16.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {name === 'deals' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <rect x="7" y="22" width="6" height="11" rx="2.5" fill="#93C5FD" />
          <rect x="17" y="16" width="6" height="17" rx="2.5" fill="#3B76EA" />
          <rect x="27" y="9" width="6" height="24" rx="2.5" fill="#1853CF" />
          <path d="M8 14L17 9L24 12L32 6" stroke="#10B981" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {name === 'timesheet' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <circle cx="20" cy="20" r="14" fill="#1853CF" />
          <circle cx="20" cy="20" r="10" fill="#FFFFFF" fillOpacity="0.95" />
          <path d="M20 13.5V20.5L24.5 23" stroke="#1853CF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}

      {name === 'websites' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <rect x="5" y="8" width="30" height="24" rx="5" fill="#1853CF" />
          <rect x="8" y="14" width="24" height="15" rx="2.5" fill="#FFFFFF" fillOpacity="0.95" />
          <circle cx="10" cy="11" r="1.2" fill="#93C5FD" />
          <circle cx="14" cy="11" r="1.2" fill="#93C5FD" />
          <rect x="11" y="17" width="9" height="9" rx="2" fill="#3B76EA" />
          <rect x="22" y="17" width="7" height="3.5" rx="1.5" fill="#93C5FD" />
          <rect x="22" y="22.5" width="7" height="3.5" rx="1.5" fill="#DBEAFE" />
        </svg>
      )}

      {name === 'design' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <path d="M20 6C12.268 6 6 11.82 6 19C6 26.18 12.268 32 20 32C21.6 32 22.8 30.8 22.5 29.3C22.2 27.9 23.3 26.5 24.8 26.5H27.5C31.09 26.5 34 23.59 34 20C34 12.268 27.732 6 20 6Z" fill="#1853CF" />
          <circle cx="14" cy="16" r="2.3" fill="#FFFFFF" />
          <circle cx="20" cy="12.5" r="2.3" fill="#93C5FD" />
          <circle cx="26.5" cy="16" r="2.3" fill="#FDE68A" />
          <circle cx="14" cy="23" r="2.3" fill="#6EE7B7" />
        </svg>
      )}

      {name === 'video' && (
        <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
          <rect x="5" y="9" width="30" height="22" rx="6" fill="#1853CF" />
          <path d="M17 15L26 20L17 25V15Z" fill="#FFFFFF" />
        </svg>
      )}
    </div>
  );
}
