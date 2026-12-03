import React, { useEffect, useState } from 'react';
import { AppType, TrayNotification, WindowState } from '../types/window';
import { XpFlagLogo, XpSpeakerIcon } from './XpIcons';

interface TaskbarProps {
  windows: WindowState[];
  startMenuOpen: boolean;
  soundEnabled: boolean;
  notification: TrayNotification | null;
  getWindowIcon: (app: AppType) => React.ReactNode;
  onToggleStartMenu: () => void;
  onTaskbarWindowClick: (id: AppType) => void;
  onToggleSound: () => void;
  onDismissNotification: () => void;
}

function formatLocalTime(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export const Taskbar: React.FC<TaskbarProps> = ({
  windows,
  startMenuOpen,
  soundEnabled,
  notification,
  getWindowIcon,
  onToggleStartMenu,
  onTaskbarWindowClick,
  onToggleSound,
  onDismissNotification,
}) => {
  const [clockText, setClockText] = useState(() => formatLocalTime(new Date()));

  useEffect(() => {
    const updateClock = () => setClockText(formatLocalTime(new Date()));
    updateClock();
    const interval = window.setInterval(updateClock, 10000);
    return () => window.clearInterval(interval);
  }, []);

  const openWindows = windows.filter((w) => w.isOpen);

  return (
    <>
      {/* Windows XP Tray Balloon Notification */}
      {notification && (
        <div
          role="status"
          aria-live="polite"
          className="font-xp fixed right-3 bottom-[46px] z-50 w-72 rounded-[6px] border border-[#222222] bg-[#FFFFE1] p-3 text-xs text-[#1A1A1A] shadow-[2px_4px_12px_rgba(0,0,0,0.3)]"
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-bold text-[#0D2E6B]">
              <span
                aria-hidden="true"
                className="flex h-4 w-4 items-center justify-center rounded-full bg-[#246CE2] text-[10px] font-bold text-white"
              >
                i
              </span>
              <span>{notification.title}</span>
            </div>
            <button
              type="button"
              onClick={onDismissNotification}
              aria-label="Close notification"
              className="flex h-4 w-4 cursor-pointer items-center justify-center rounded-[2px] border border-[#C7C3B6] bg-[#ECE9D8] text-[10px] font-bold text-[#333333] hover:bg-[#DFDAD0]"
            >
              ×
            </button>
          </div>
          <p className="leading-relaxed text-[#222222]">
            {notification.message}
          </p>
        </div>
      )}

      {/* Fixed Windows XP Luna Taskbar */}
      <footer className="xp-taskbar font-xp fixed inset-x-0 bottom-0 z-40 flex h-[36px] items-center justify-between select-none">
        {/* Left: Start Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleStartMenu();
          }}
          aria-expanded={startMenuOpen}
          aria-haspopup="menu"
          className={`flex h-full shrink-0 cursor-pointer items-center gap-1.5 rounded-r-[11px] pr-4 pl-2.5 text-white focus-visible:outline-2 focus-visible:outline-yellow-300 ${
            startMenuOpen ? 'xp-start-btn-open' : 'xp-start-btn'
          }`}
        >
          <XpFlagLogo className="h-5 w-5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]" />
          <span className="xp-title-shadow text-[14px] font-bold italic tracking-wide">
            start
          </span>
        </button>

        {/* Center: Running Application Buttons */}
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto px-2">
          {openWindows.map((win) => {
            const isHighlighted = win.isActive && !win.isMinimized;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onTaskbarWindowClick(win.id)}
                title={win.title}
                className={`flex h-[26px] max-w-[175px] min-w-[90px] flex-1 cursor-pointer items-center gap-1.5 rounded-[3px] px-2 text-left text-xs text-white transition-colors focus-visible:outline-2 focus-visible:outline-yellow-300 ${
                  isHighlighted ? 'xp-taskbar-item-active font-bold' : 'xp-taskbar-item font-normal'
                }`}
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center">
                  {getWindowIcon(win.id)}
                </span>
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>

        {/* Right: System Tray + Sound Toggle + Live Digital Clock */}
        <div className="xp-tray flex h-full shrink-0 items-center gap-2.5 px-3 text-white">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            title={soundEnabled ? 'Sound: On (click to mute)' : 'Sound: Muted (click to enable)'}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-yellow-300"
          >
            <XpSpeakerIcon className="h-4 w-4" muted={!soundEnabled} />
          </button>

          <time
            aria-label="Current local time"
            className="text-xs font-normal whitespace-nowrap text-white tabular-nums"
          >
            {clockText}
          </time>
        </div>
      </footer>
    </>
  );
};
