import React, { useRef } from 'react';
import { AppType, WindowState } from '../types/window';

interface WindowFrameProps {
  win: WindowState;
  icon: React.ReactNode;
  isMobile: boolean;
  workspaceBounds: { width: number; height: number };
  onFocus: (id: AppType) => void;
  onMinimize: (id: AppType) => void;
  onToggleMaximize: (id: AppType) => void;
  onClose: (id: AppType) => void;
  onUpdateGeometry: (
    id: AppType,
    next: { x: number; y: number; width: number; height: number }
  ) => void;
  children: React.ReactNode;
}

type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const MIN_WIDTH = 340;
const MIN_HEIGHT = 240;

export const WindowFrame: React.FC<WindowFrameProps> = ({
  win,
  icon,
  isMobile,
  workspaceBounds,
  onFocus,
  onMinimize,
  onToggleMaximize,
  onClose,
  onUpdateGeometry,
  children,
}) => {
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeStateRef = useRef<{
    dir: ResizeDirection;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const handleTitlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    onFocus(win.id);

    if (isMobile || win.isMaximized) return;

    e.preventDefault();
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };

    const handleMove = (ev: PointerEvent) => {
      if (!dragStateRef.current) return;
      const dx = ev.clientX - dragStateRef.current.startX;
      const dy = ev.clientY - dragStateRef.current.startY;

      const maxX = Math.max(0, workspaceBounds.width - 120);
      const maxY = Math.max(0, workspaceBounds.height - 32);

      const clampedX = Math.min(
        maxX,
        Math.max(-win.width + 120, dragStateRef.current.origX + dx)
      );
      const clampedY = Math.min(
        maxY,
        Math.max(0, dragStateRef.current.origY + dy)
      );

      onUpdateGeometry(win.id, {
        x: clampedX,
        y: clampedY,
        width: win.width,
        height: win.height,
      });
    };

    const handleUp = () => {
      dragStateRef.current = null;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const handleResizePointerDown =
    (dir: ResizeDirection) => (e: React.PointerEvent<HTMLDivElement>) => {
      if (isMobile || win.isMaximized) return;
      e.preventDefault();
      e.stopPropagation();
      onFocus(win.id);

      resizeStateRef.current = {
        dir,
        startX: e.clientX,
        startY: e.clientY,
        origX: win.x,
        origY: win.y,
        origW: win.width,
        origH: win.height,
      };

      const handleMove = (ev: PointerEvent) => {
        const st = resizeStateRef.current;
        if (!st) return;

        const dx = ev.clientX - st.startX;
        const dy = ev.clientY - st.startY;

        let nextX = st.origX;
        let nextY = st.origY;
        let nextW = st.origW;
        let nextH = st.origH;

        if (st.dir.includes('e')) {
          nextW = Math.max(
            MIN_WIDTH,
            Math.min(workspaceBounds.width - st.origX, st.origW + dx)
          );
        }
        if (st.dir.includes('s')) {
          nextH = Math.max(
            MIN_HEIGHT,
            Math.min(workspaceBounds.height - st.origY, st.origH + dy)
          );
        }
        if (st.dir.includes('w')) {
          const proposedW = st.origW - dx;
          if (proposedW >= MIN_WIDTH) {
            const clampedLeft = Math.max(0, st.origX + dx);
            nextW = st.origW + (st.origX - clampedLeft);
            nextX = clampedLeft;
          } else {
            nextW = MIN_WIDTH;
            nextX = st.origX + (st.origW - MIN_WIDTH);
          }
        }
        if (st.dir.includes('n')) {
          const proposedH = st.origH - dy;
          if (proposedH >= MIN_HEIGHT) {
            const clampedTop = Math.max(0, st.origY + dy);
            nextH = st.origH + (st.origY - clampedTop);
            nextY = clampedTop;
          } else {
            nextH = MIN_HEIGHT;
            nextY = st.origY + (st.origH - MIN_HEIGHT);
          }
        }

        onUpdateGeometry(win.id, {
          x: nextX,
          y: nextY,
          width: nextW,
          height: nextH,
        });
      };

      const handleUp = () => {
        resizeStateRef.current = null;
        window.removeEventListener('pointermove', handleMove);
        window.removeEventListener('pointerup', handleUp);
      };

      window.addEventListener('pointermove', handleMove);
      window.addEventListener('pointerup', handleUp);
    };

  const effectivelyMaximized = isMobile || win.isMaximized;

  const style: React.CSSProperties = effectivelyMaximized
    ? {
        left: 0,
        top: 0,
        width: '100%',
        height: '100%',
        zIndex: win.isMinimized ? -1 : win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.isMinimized ? -1 : win.zIndex,
      };

  return (
    <section
      aria-label={win.title}
      onPointerDown={() => onFocus(win.id)}
      style={style}
      className={`font-xp absolute flex flex-col overflow-hidden bg-[#ECE9D8] ${
        effectivelyMaximized ? 'rounded-none' : 'rounded-t-[8px] rounded-b-[4px]'
      } ${
        win.isActive ? 'xp-window-frame-active' : 'xp-window-frame-inactive'
      } ${
        win.isMinimized
          ? 'pointer-events-none invisible opacity-0'
          : 'visible opacity-100'
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => {
          if (!isMobile) onToggleMaximize(win.id);
        }}
        className={`flex h-[30px] shrink-0 items-center justify-between gap-2 px-2 select-none ${
          effectivelyMaximized ? '' : 'cursor-move'
        } ${win.isActive ? 'xp-titlebar-active' : 'xp-titlebar-inactive'}`}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="flex h-4 w-4 shrink-0 items-center justify-center">
            {icon}
          </span>
          <h2 className="xp-title-shadow truncate text-[13px] font-bold tracking-tight text-white">
            {win.title}
          </h2>
        </div>

        {/* Classic XP Window Control Buttons */}
        <div className="flex shrink-0 items-center gap-[3px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(win.id);
            }}
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center rounded-[3px] border border-white/80 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-brightness hover:brightness-110 active:brightness-90 focus-visible:outline-2 focus-visible:outline-yellow-300"
            style={{
              background: win.isActive
                ? 'linear-gradient(180deg, #569BFF 0%, #246CE2 55%, #0D4BC7 100%)'
                : 'linear-gradient(180deg, #A9C2EE 0%, #7F9ED9 100%)',
            }}
          >
            <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
              <rect x="2.5" y="8" width="7" height="2" fill="currentColor" />
            </svg>
          </button>

          {!isMobile && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMaximize(win.id);
              }}
              aria-label={
                win.isMaximized
                  ? `Restore Down ${win.title}`
                  : `Maximize ${win.title}`
              }
              title={win.isMaximized ? 'Restore Down' : 'Maximize'}
              className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center rounded-[3px] border border-white/80 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-brightness hover:brightness-110 active:brightness-90 focus-visible:outline-2 focus-visible:outline-yellow-300"
              style={{
                background: win.isActive
                  ? 'linear-gradient(180deg, #569BFF 0%, #246CE2 55%, #0D4BC7 100%)'
                  : 'linear-gradient(180deg, #A9C2EE 0%, #7F9ED9 100%)',
              }}
            >
              {win.isMaximized ? (
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                  <path
                    d="M4 2.5H9.5V8H8V4H4V2.5ZM2.5 4.5H8V10H2.5V4.5ZM3.7 6V8.8H6.8V6H3.7Z"
                    fill="currentColor"
                  />
                </svg>
              ) : (
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true">
                  <rect
                    x="2.2"
                    y="2.2"
                    width="7.6"
                    height="7.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="2.2"
                    y1="3.4"
                    x2="9.8"
                    y2="3.4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(win.id);
            }}
            aria-label={`Close ${win.title}`}
            title="Close"
            className="flex h-[21px] w-[21px] cursor-pointer items-center justify-center rounded-[3px] border border-white/85 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] transition-brightness hover:brightness-110 active:brightness-90 focus-visible:outline-2 focus-visible:outline-yellow-300"
            style={{
              background: win.isActive
                ? 'linear-gradient(180deg, #F3876A 0%, #DE4827 48%, #B7260B 100%)'
                : 'linear-gradient(180deg, #D28B80 0%, #B36156 100%)',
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
      </div>

      {/* Application Content */}
      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-white">
        {children}
      </div>

      {/* 8-Direction Resize Handles (Desktop non-maximized only) */}
      {!effectivelyMaximized && (
        <>
          <div
            onPointerDown={handleResizePointerDown('n')}
            className="absolute inset-x-2 top-0 h-1 cursor-n-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('s')}
            className="absolute inset-x-2 bottom-0 h-1.5 cursor-s-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('w')}
            className="absolute inset-y-2 left-0 w-1.5 cursor-w-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('e')}
            className="absolute inset-y-2 right-0 w-1.5 cursor-e-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('nw')}
            className="absolute top-0 left-0 h-2.5 w-2.5 cursor-nw-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('ne')}
            className="absolute top-0 right-0 h-2.5 w-2.5 cursor-ne-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('sw')}
            className="absolute bottom-0 left-0 h-2.5 w-2.5 cursor-sw-resize"
          />
          <div
            onPointerDown={handleResizePointerDown('se')}
            className="absolute right-0 bottom-0 h-3 w-3 cursor-se-resize"
          />
        </>
      )}
    </section>
  );
};
