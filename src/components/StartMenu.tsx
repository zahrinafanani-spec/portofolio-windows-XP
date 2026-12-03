import React from 'react';
import { PROFILE } from '../data/profile';
import { AppType } from '../types/window';
import {
  XpAboutFolderIcon,
  XpBrowserIcon,
  XpComputerIcon,
  XpControlPanelIcon,
  XpFolderIcon,
  XpGameIcon,
  XpHelpIcon,
  XpMessengerIcon,
  XpNotepadIcon,
} from './XpIcons';

interface StartMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenApp: (app: AppType) => void;
  onUnsupportedAction: (label: string) => void;
  onLogOff: () => void;
}

export const StartMenu: React.FC<StartMenuProps> = ({
  isOpen,
  onClose,
  onOpenApp,
  onUnsupportedAction,
  onLogOff,
}) => {
  if (!isOpen) return null;

  const leftItems: { label: string; app: AppType; icon: React.ReactNode }[] = [
    {
      label: 'My Portfolio',
      app: 'portfolio_explorer',
      icon: <XpFolderIcon className="h-7 w-7 shrink-0" />,
    },
    {
      label: 'About Me',
      app: 'about_explorer',
      icon: <XpAboutFolderIcon className="h-7 w-7 shrink-0" />,
    },
    {
      label: 'Experience',
      app: 'experience',
      icon: <XpMessengerIcon className="h-7 w-7 shrink-0" />,
    },
    {
      label: 'Curriculum Vitae',
      app: 'cv_notepad',
      icon: <XpNotepadIcon className="h-7 w-7 shrink-0" />,
    },
    {
      label: 'Connect With Me',
      app: 'connect_browser',
      icon: <XpBrowserIcon className="h-7 w-7 shrink-0" />,
    },
    {
      label: 'Pixel Catch',
      app: 'pixel_catch_game',
      icon: <XpGameIcon className="h-7 w-7 shrink-0" />,
    },
  ];

  const rightItems: { label: string; icon: React.ReactNode }[] = [
    {
      label: 'My Documents',
      icon: <XpFolderIcon className="h-6 w-6 shrink-0" />,
    },
    {
      label: 'My Computer',
      icon: <XpComputerIcon className="h-6 w-6 shrink-0" />,
    },
    {
      label: 'Control Panel',
      icon: <XpControlPanelIcon className="h-6 w-6 shrink-0" />,
    },
    {
      label: 'Help and Support',
      icon: <XpHelpIcon className="h-6 w-6 shrink-0" />,
    },
  ];

  return (
    <div
      role="menu"
      aria-label="Start Menu"
      onClick={(e) => e.stopPropagation()}
      className="font-xp fixed bottom-[36px] left-0 z-50 w-[min(370px,calc(100vw-8px))] overflow-hidden rounded-t-[8px] border-2 border-[#0831D9] bg-[#ECE9D8] shadow-[4px_6px_22px_rgba(0,0,0,0.45)] sm:bottom-[36px]"
    >
      {/* Top User Header */}
      <div
        className="flex items-center gap-3 border-b border-[#16429B] px-3 py-2.5 text-white"
        style={{
          background:
            'linear-gradient(180deg, #2C78EB 0%, #1F62D4 55%, #1851B8 100%)',
        }}
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_ybnwhhybnwhhybnw_80026f5c.jpg"
          alt={PROFILE.owner}
          referrerPolicy="no-referrer"
          className="h-11 w-11 shrink-0 rounded-[4px] border-2 border-white bg-[#D3E5FA] object-cover object-top shadow"
        />
        <div className="min-w-0">
          <p className="xp-title-shadow truncate text-sm font-bold text-white">
            {PROFILE.owner}
          </p>
          <p className="truncate text-[11px] text-blue-100">
            {PROFILE.professionalIdentity}
          </p>
        </div>
      </div>

      {/* Orange accent hairline like classic XP Luna Start Menu */}
      <div
        className="h-[2px] w-full"
        style={{
          background:
            'linear-gradient(90deg, rgba(235,140,36,0.2) 0%, #EB8C24 50%, rgba(235,140,36,0.2) 100%)',
        }}
      />

      {/* Two-Column Start Menu Body */}
      <div className="grid grid-cols-1 bg-white sm:grid-cols-2">
        {/* Left White Column: Portfolio Applications */}
        <div className="flex flex-col gap-1 border-b border-[#D8E2F3] bg-white p-2 sm:border-r sm:border-b-0">
          {leftItems.map((item) => (
            <button
              key={item.app}
              type="button"
              role="menuitem"
              onClick={() => {
                onOpenApp(item.app);
                onClose();
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-[3px] px-2 py-2 text-left text-xs font-bold text-[#1A1A1A] transition-colors hover:bg-[#316AC5] hover:text-white focus-visible:bg-[#316AC5] focus-visible:text-white focus-visible:outline-none"
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Right Blue Column: System Locations (Simulated Notice) */}
        <div className="flex flex-col gap-1 bg-[#D3E5FA] p-2">
          {rightItems.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => {
                onUnsupportedAction(item.label);
                onClose();
              }}
              className="flex cursor-pointer items-center gap-2 rounded-[3px] px-2 py-2 text-left text-xs font-semibold text-[#0F2C6B] transition-colors hover:bg-[#316AC5] hover:text-white focus-visible:bg-[#316AC5] focus-visible:text-white focus-visible:outline-none"
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Bar: Log Off */}
      <div
        className="flex items-center justify-end gap-2 border-t border-[#1D53B8] px-3 py-2 text-xs text-white"
        style={{
          background:
            'linear-gradient(180deg, #3A82EF 0%, #2463D4 60%, #1B4DB3 100%)',
        }}
      >
        <button
          type="button"
          onClick={() => {
            onClose();
            onLogOff();
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-[3px] px-2.5 py-1 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-yellow-300"
        >
          <span
            aria-hidden="true"
            className="flex h-5 w-5 items-center justify-center rounded-[2px] border border-white/60 bg-[#E69A28] text-[10px] font-bold text-white"
          >
            🔑
          </span>
          <span>Log Off</span>
        </button>
      </div>
    </div>
  );
};
