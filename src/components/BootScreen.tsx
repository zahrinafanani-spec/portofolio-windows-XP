import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';
import { XpFlagLogo, XpSpeakerIcon } from './XpIcons';

interface BootScreenProps {
  onEnter: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const BootScreen: React.FC<BootScreenProps> = ({
  onEnter,
  soundEnabled,
  onToggleSound,
}) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsReady(true);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isReady && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isReady, onEnter]);

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 py-8 text-white"
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #1C5BD6 0%, #0A379E 48%, #041D5E 100%)',
      }}
    >
      {/* Subtle XP welcome top & bottom framing bands */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-14 border-b border-[#5B95FA]/40"
        style={{
          background: 'linear-gradient(180deg, #002375 0%, #09359A 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 border-t border-[#5B95FA]/40"
        style={{
          background: 'linear-gradient(180deg, #09359A 0%, #002375 100%)',
        }}
      />

      {/* Top Bar: Owner & Sound Toggle */}
      <div className="relative z-10 flex w-full max-w-4xl items-center justify-between text-xs text-blue-100">
        <span className="font-xp tracking-wide text-blue-100/90">
          {PROFILE.owner}
        </span>
        <button
          type="button"
          onClick={onToggleSound}
          className="flex items-center gap-1.5 rounded border border-white/25 bg-white/10 px-2.5 py-1 text-xs text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          title={soundEnabled ? 'Mute sound' : 'Enable startup sound'}
        >
          <XpSpeakerIcon className="h-3.5 w-3.5" muted={!soundEnabled} />
          <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
        </button>
      </div>

      {/* Center Boot Stage */}
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <div className="mb-5 flex items-center gap-3">
          <XpFlagLogo className="h-11 w-11 drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]" />
          <div className="text-left">
            <p className="text-xs font-medium tracking-wider text-blue-200 uppercase">
              Portfolio OS
            </p>
            <p className="text-lg font-bold tracking-tight text-white">
              {PROFILE.professionalIdentity}
            </p>
          </div>
        </div>

        <h1
          className="font-pixel mb-7 text-3xl leading-snug font-semibold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] sm:text-4xl md:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          {PROFILE.headline}
        </h1>

        {/* Loading status / Segmented XP progress bar */}
        <div className="flex flex-col items-center gap-3">
          <p className="font-xp text-sm font-medium text-blue-100">
            {isReady ? 'SYSTEM READY' : 'Loading your experience...'}
          </p>

          <div
            className="relative h-5 w-64 overflow-hidden rounded-[4px] border-2 border-[#7FA8EE] bg-[#041645] p-[3px] shadow-[inset_0_1px_3px_rgba(0,0,0,0.75)]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={isReady ? 100 : 65}
            aria-label="Boot progress"
          >
            {isReady ? (
              <div className="flex h-full w-full gap-[3px]">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-full flex-1 rounded-[1px]"
                    style={{
                      background:
                        'linear-gradient(180deg, #8CF77E 0%, #3AC931 55%, #1F8D19 100%)',
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="xp-boot-segments flex h-full gap-[3px]">
                {[0, 1, 2, 3, 4].map((seg) => (
                  <span
                    key={seg}
                    className="h-full w-3.5 rounded-[1px]"
                    style={{
                      background:
                        'linear-gradient(180deg, #98D4FF 0%, #3E95F5 50%, #1B67D1 100%)',
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ENTER button once ready */}
          <div className="mt-4 h-11">
            {isReady && (
              <button
                type="button"
                onClick={onEnter}
                autoFocus
                className="font-pixel cursor-pointer rounded-[3px] border-2 border-[#E7F2FF] px-8 py-2 text-base font-bold tracking-widest text-white shadow-[0_3px_12px_rgba(0,0,0,0.4)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                style={{
                  background:
                    'linear-gradient(180deg, #5AC153 0%, #3A9C33 50%, #267821 100%)',
                }}
              >
                ENTER
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom hint */}
      <div className="relative z-10 text-center text-xs text-blue-100/85">
        {isReady
          ? 'Click ENTER or press Enter to open desktop'
          : 'Initializing desktop workspace...'}
      </div>
    </div>
  );
};
