import React from 'react';
import type {ThemeMode} from '../types';

interface EyeThemeSwitchProps {
  theme: ThemeMode;
  onToggle: () => void;
  className?: string;
}

/**
 * Interactive Eye Theme Switch:
 * - Closed eye = Dark Navy editorial identity (initial state)
 * - Open eye   = Light Warm Cream editorial presentation
 */
export const EyeThemeSwitch: React.FC<EyeThemeSwitchProps> = ({
  theme,
  onToggle,
  className = '',
}) => {
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isLight}
      aria-label={
        isLight
          ? 'Light theme active (open eye). Switch to dark obsidian theme.'
          : 'Dark obsidian theme active (closed eye). Switch to light cream theme.'
      }
      title={isLight ? 'Light theme (Open Eye)' : 'Dark obsidian theme (Closed Eye)'}
      className={`inline-flex items-center justify-center gap-2 min-h-[40px] min-w-[44px] px-2.5 py-1.5 border border-[var(--border-hairline)] hover:border-[var(--border-strong)] text-[var(--text-primary)] transition-colors duration-200 whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width="26"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {isLight ? (
          /* Open Eye — Light Theme */
          <>
            <path
              d="M2 9C5.5 3.4 9.8 1.5 14 1.5C18.2 1.5 22.5 3.4 26 9C22.5 14.6 18.2 16.5 14 16.5C9.8 16.5 5.5 14.6 2 9Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="9" r="4.1" fill="#202020" />
            <circle cx="14" cy="9" r="1.7" fill="#F3E4C9" />
            <circle cx="15.3" cy="7.7" r="0.65" fill="#FC3636" />
          </>
        ) : (
          /* Closed Eye — Dark Obsidian Theme (initial state) */
          <>
            <path
              d="M2.5 8.5C6 12.8 10 14.2 14 14.2C18 14.2 22 12.8 25.5 8.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M6.5 12.5L4.8 15.2M10.2 14L9.5 16.8M14 14.4V17.2M17.8 14L18.5 16.8M21.5 12.5L23.2 15.2"
              stroke="#FC3636"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
      <span className="sr-only">
        {isLight ? 'Switch to dark obsidian theme' : 'Switch to light theme'}
      </span>
    </button>
  );
};
