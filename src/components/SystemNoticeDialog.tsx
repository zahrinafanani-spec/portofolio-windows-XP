import React, { useEffect, useRef } from 'react';
import { XpWarningIcon } from './XpIcons';

interface SystemNoticeDialogProps {
  isOpen: boolean;
  onContinue: () => void;
}

export const SystemNoticeDialog: React.FC<SystemNoticeDialogProps> = ({
  isOpen,
  onContinue,
}) => {
  const continueBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    continueBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onContinue();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onContinue]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/25 p-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="xp-system-notice-title"
        aria-describedby="xp-system-notice-desc"
        className="xp-window-frame-active font-xp w-full max-w-[420px] overflow-hidden rounded-t-[8px] rounded-b-[4px] bg-[#ECE9D8] text-[#1A1A1A]"
      >
        {/* Windows XP Luna Dialog Title Bar */}
        <div className="xp-titlebar-active flex h-[30px] items-center justify-between px-2.5 select-none">
          <h2
            id="xp-system-notice-title"
            className="xp-title-shadow text-[13px] font-bold text-white"
          >
            System Notice
          </h2>
          <button
            type="button"
            onClick={onContinue}
            aria-label="Close System Notice"
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center rounded-[3px] border border-white/85 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] hover:brightness-110 active:brightness-90 focus-visible:outline-2 focus-visible:outline-yellow-300"
            style={{
              background:
                'linear-gradient(180deg, #F3876A 0%, #DE4827 48%, #B7260B 100%)',
            }}
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
              <path
                d="M3 3L9 9M9 3L3 9"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Dialog Body */}
        <div className="p-5">
          <div className="flex items-start gap-4">
            <XpWarningIcon className="h-10 w-10 shrink-0" />
            <div className="min-w-0 space-y-1.5">
              <p className="text-[14px] font-bold text-[#0D2E6B]">
                For the best experience
              </p>
              <p
                id="xp-system-notice-desc"
                className="text-[13px] leading-relaxed text-[#222222]"
              >
                This portfolio is best experienced on a laptop or desktop. You
                can still continue on your current device, but some
                desktop-style interactions may feel more comfortable on a larger
                screen.
              </p>
            </div>
          </div>

          <div className="mt-5 flex justify-end border-t border-[#D4D0C8] pt-3.5">
            <button
              ref={continueBtnRef}
              type="button"
              onClick={onContinue}
              className="xp-btn min-h-[36px] min-w-[100px] cursor-pointer rounded-[3px] px-5 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245EDC]"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
