import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { ThemeMode } from '../hooks/useTheme';
import { SiteContent } from '../i18n/content';

interface ThemeSwitcherProps {
  theme: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  labels: SiteContent['nav'];
  variant?: 'inline';
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  theme,
  onChange,
  labels,
}) => {
  const options: { mode: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { mode: 'light', label: labels.themeLight, icon: <Sun className="w-3.5 h-3.5" aria-hidden="true" /> },
    { mode: 'dark', label: labels.themeDark, icon: <Moon className="w-3.5 h-3.5" aria-hidden="true" /> },
    { mode: 'system', label: labels.themeSystem, icon: <Monitor className="w-3.5 h-3.5" aria-hidden="true" /> },
  ];

  return (
    <div
      role="group"
      aria-label={labels.themeLabel}
      className="bg-[#EFEFF2] dark:bg-[#222429] border border-black/[0.08] dark:border-white/[0.1] rounded-lg p-1 inline-flex items-center gap-0.5"
    >
      {options.map((opt) => {
        const active = theme === opt.mode;
        return (
          <button
            key={opt.mode}
            type="button"
            onClick={() => onChange(opt.mode)}
            aria-pressed={active}
            className={`focus-ring inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-white dark:bg-[#1A1B1E] text-[#17181B] dark:text-[#F5F5F7] shadow-xs border border-black/[0.06] dark:border-white/[0.08]'
                : 'text-[#4A4D55] dark:text-[#B9BDC7] hover:text-[#17181B] dark:hover:text-[#F5F5F7]'
            }`}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
