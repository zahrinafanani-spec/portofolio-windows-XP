import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CONNECT_CONTENT } from '../data/socialLinks';
import { AppType, TrayNotification, WindowState } from '../types/window';
import { soundEngine } from '../utils/sound';
import { BlissWallpaper } from './BlissWallpaper';
import { DesktopIcon } from './DesktopIcon';
import { StartMenu } from './StartMenu';
import { SystemNoticeDialog } from './SystemNoticeDialog';
import { Taskbar } from './Taskbar';
import { WindowFrame } from './WindowFrame';
import {
  XpAboutFolderIcon,
  XpBrowserIcon,
  XpCameraIcon,
  XpEmailIcon,
  XpFolderIcon,
  XpGameIcon,
  XpInstagramIcon,
  XpLinkedInIcon,
  XpMessengerIcon,
  XpNotepadIcon,
  XpPhoneIcon,
} from './XpIcons';
import { AboutWindow } from './apps/AboutWindow';
import { BrowserWindow } from './apps/BrowserWindow';
import { ExperienceWindow } from './apps/ExperienceWindow';
import { ExplorerWindow } from './apps/ExplorerWindow';
import { MyPicturesWindow } from './apps/MyPicturesWindow';
import { NotepadWindow } from './apps/NotepadWindow';
import { PixelCatchWindow } from './apps/PixelCatchWindow';

interface DesktopProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLogOff: () => void;
}

const DEFAULT_WINDOW_SPECS: Record<
  AppType,
  { title: string; width: number; height: number; offsetX: number; offsetY: number }
> = {
  portfolio_explorer: {
    title: 'My Portfolio',
    width: 760,
    height: 500,
    offsetX: 220,
    offsetY: 40,
  },
  about_explorer: {
    title: 'About Me',
    width: 650,
    height: 440,
    offsetX: 260,
    offsetY: 68,
  },
  experience: {
    title: 'My Professional Experience',
    width: 700,
    height: 480,
    offsetX: 300,
    offsetY: 54,
  },
  cv_notepad: {
    title: 'Zahrina_CV.txt',
    width: 620,
    height: 450,
    offsetX: 340,
    offsetY: 82,
  },
  connect_browser: {
    title: 'Connect With Me - Internet Explorer',
    width: 750,
    height: 500,
    offsetX: 250,
    offsetY: 46,
  },
  pixel_catch_game: {
    title: 'Pixel Catch',
    width: 520,
    height: 480,
    offsetX: 330,
    offsetY: 50,
  },
  my_pictures: {
    title: 'My Pictures',
    width: 880,
    height: 580,
    offsetX: 180,
    offsetY: 36,
  },
};

function createInitialWindows(bounds: {
  width: number;
  height: number;
}): WindowState[] {
  return (Object.keys(DEFAULT_WINDOW_SPECS) as AppType[]).map((app, index) => {
    const spec = DEFAULT_WINDOW_SPECS[app];
    const width = Math.min(spec.width, Math.max(320, bounds.width - 40));
    const height = Math.min(spec.height, Math.max(260, bounds.height - 40));
    const x = Math.max(12, Math.min(spec.offsetX, bounds.width - width - 12));
    const y = Math.max(12, Math.min(spec.offsetY, bounds.height - height - 12));

    return {
      id: app,
      type: app,
      title: spec.title,
      x,
      y,
      width,
      height,
      zIndex: 10 + index,
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      previousPosition: { x, y },
      previousSize: { width, height },
      isActive: false,
    };
  });
}

export const Desktop: React.FC<DesktopProps> = ({
  soundEnabled,
  onToggleSound,
  onLogOff,
}) => {
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const [workspaceBounds, setWorkspaceBounds] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height:
      typeof window !== 'undefined' ? Math.max(400, window.innerHeight - 36) : 720,
  }));
  const isMobile = workspaceBounds.width < 768;

  const [windows, setWindows] = useState<WindowState[]>(() =>
    createInitialWindows(workspaceBounds)
  );
  const nextZRef = useRef(30);
  const [selectedIconId, setSelectedIconId] = useState<string | null>(null);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [notification, setNotification] = useState<TrayNotification | null>(
    null
  );
  const [showSystemNotice, setShowSystemNotice] = useState(true);
  const [portfolioProjectRequest, setPortfolioProjectRequest] = useState<{
    projectNumber: number;
    requestId: number;
  } | null>(null);
  const notifTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateBounds = () => {
      if (!workspaceRef.current) return;
      setWorkspaceBounds({
        width: workspaceRef.current.clientWidth,
        height: workspaceRef.current.clientHeight,
      });
    };
    updateBounds();
    window.addEventListener('resize', updateBounds);
    return () => window.removeEventListener('resize', updateBounds);
  }, []);

  const showNotification = useCallback((title: string, message: string) => {
    if (notifTimerRef.current) {
      window.clearTimeout(notifTimerRef.current);
    }
    soundEngine.playBalloon();
    setNotification({ id: Date.now(), title, message });
    notifTimerRef.current = window.setTimeout(() => {
      setNotification(null);
    }, 5200);
  }, []);

  const focusWindow = useCallback((id: AppType) => {
    const z = ++nextZRef.current;
    setWindows((prev) =>
      prev.map((w) => ({
        ...w,
        isActive: w.id === id,
        zIndex: w.id === id ? z : w.zIndex,
      }))
    );
  }, []);

  const openApp = useCallback(
    (app: AppType) => {
      const z = ++nextZRef.current;
      let playedOpen = false;

      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== app) {
            return { ...w, isActive: false };
          }
          if (!w.isOpen || w.isMinimized) {
            playedOpen = true;
          }
          const spec = DEFAULT_WINDOW_SPECS[app];
          const clampedW = Math.min(
            w.isOpen ? w.width : spec.width,
            Math.max(320, workspaceBounds.width - 24)
          );
          const clampedH = Math.min(
            w.isOpen ? w.height : spec.height,
            Math.max(240, workspaceBounds.height - 24)
          );
          const clampedX = Math.max(
            8,
            Math.min(w.isOpen ? w.x : spec.offsetX, workspaceBounds.width - clampedW - 8)
          );
          const clampedY = Math.max(
            8,
            Math.min(w.isOpen ? w.y : spec.offsetY, workspaceBounds.height - clampedH - 8)
          );

          return {
            ...w,
            isOpen: true,
            isMinimized: false,
            isActive: true,
            zIndex: z,
            x: clampedX,
            y: clampedY,
            width: clampedW,
            height: clampedH,
          };
        })
      );

      if (playedOpen) {
        soundEngine.playOpen();
      }
      setStartMenuOpen(false);
    },
    [workspaceBounds]
  );

  const openPortfolioProject = useCallback(
    (projectNumber: number) => {
      setPortfolioProjectRequest({
        projectNumber,
        requestId: Date.now(),
      });
      openApp('portfolio_explorer');
    },
    [openApp]
  );

  const minimizeWindow = useCallback((id: AppType) => {
    soundEngine.playClick();
    setWindows((prev) => {
      const updated = prev.map((w) =>
        w.id === id ? { ...w, isMinimized: true, isActive: false } : w
      );
      const topVisible = updated
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      if (!topVisible) return updated;
      return updated.map((w) => ({
        ...w,
        isActive: w.id === topVisible.id,
      }));
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id: AppType) => {
    soundEngine.playClick();
    const z = ++nextZRef.current;
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== id) return { ...w, isActive: false };
        if (w.isMaximized) {
          return {
            ...w,
            isMaximized: false,
            isActive: true,
            zIndex: z,
            x: w.previousPosition.x,
            y: w.previousPosition.y,
            width: w.previousSize.width,
            height: w.previousSize.height,
          };
        }
        return {
          ...w,
          isMaximized: true,
          isActive: true,
          zIndex: z,
          previousPosition: { x: w.x, y: w.y },
          previousSize: { width: w.width, height: w.height },
        };
      })
    );
  }, []);

  const closeWindow = useCallback((id: AppType) => {
    soundEngine.playClose();
    setWindows((prev) => {
      const updated = prev.map((w) =>
        w.id === id
          ? {
              ...w,
              isOpen: false,
              isMinimized: false,
              isMaximized: false,
              isActive: false,
            }
          : w
      );
      const topVisible = updated
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      if (!topVisible) return updated;
      return updated.map((w) => ({
        ...w,
        isActive: w.id === topVisible.id,
      }));
    });
  }, []);

  const updateWindowGeometry = useCallback(
    (
      id: AppType,
      next: { x: number; y: number; width: number; height: number }
    ) => {
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? {
                ...w,
                x: next.x,
                y: next.y,
                width: next.width,
                height: next.height,
              }
            : w
        )
      );
    },
    []
  );

  const handleTaskbarWindowClick = useCallback(
    (id: AppType) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;
      if (target.isMinimized || !target.isActive) {
        openApp(id);
      } else {
        minimizeWindow(id);
      }
      setStartMenuOpen(false);
    },
    [windows, openApp, minimizeWindow]
  );

  const handleEmailLaunch = useCallback(() => {
    soundEngine.playOpen();
    const mailHref = `mailto:${CONNECT_CONTENT.contacts.email}`;
    const anchor = document.createElement('a');
    anchor.href = mailHref;
    anchor.click();
    showNotification(
      'Email',
      `Opening default mail app for ${CONNECT_CONTENT.contacts.email}.`
    );
  }, [showNotification]);

  const handleUnsupportedStartAction = useCallback(
    (label: string) => {
      showNotification(
        label,
        `"${label}" is an operating system action and is not supported in this web portfolio simulation.`
      );
    },
    [showNotification]
  );

  // Global keyboard Escape handling
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStartMenuOpen(false);
        setSelectedIconId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const getWindowIcon = useCallback((app: AppType, small = true) => {
    const cls = small ? 'h-4 w-4' : 'h-11 w-11';
    switch (app) {
      case 'portfolio_explorer':
        return <XpFolderIcon className={cls} />;
      case 'about_explorer':
        return <XpAboutFolderIcon className={cls} />;
      case 'experience':
        return <XpMessengerIcon className={cls} />;
      case 'cv_notepad':
        return <XpNotepadIcon className={cls} />;
      case 'connect_browser':
        return <XpBrowserIcon className={cls} />;
      case 'pixel_catch_game':
        return <XpGameIcon className={cls} />;
      case 'my_pictures':
        return <XpCameraIcon className={cls} />;
    }
  }, []);

  const handleOpenExternalUrl = useCallback((url: string) => {
    soundEngine.playOpen();
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  }, []);

  const handlePhoneLaunch = useCallback(() => {
    soundEngine.playOpen();
    const telHref = `tel:${CONNECT_CONTENT.contacts.phone.replace(/[^+\d]/g, '')}`;
    const anchor = document.createElement('a');
    anchor.href = telHref;
    anchor.click();
    showNotification(
      'Phone',
      `Calling ${CONNECT_CONTENT.contacts.phone}...`
    );
  }, [showNotification]);

  const desktopIcons: {
    id: string;
    label: string;
    icon: React.ReactNode;
    onActivate: () => void;
  }[] = [
    {
      id: 'portfolio_explorer',
      label: 'My Portfolio',
      icon: <XpFolderIcon className="h-11 w-11" />,
      onActivate: () => openApp('portfolio_explorer'),
    },
    {
      id: 'about_explorer',
      label: 'About Me',
      icon: <XpAboutFolderIcon className="h-11 w-11" />,
      onActivate: () => openApp('about_explorer'),
    },
    {
      id: 'experience',
      label: 'Experience',
      icon: <XpMessengerIcon className="h-11 w-11" />,
      onActivate: () => openApp('experience'),
    },
    {
      id: 'cv_notepad',
      label: 'Curriculum Vitae',
      icon: <XpNotepadIcon className="h-11 w-11" />,
      onActivate: () => openApp('cv_notepad'),
    },
    {
      id: 'email',
      label: 'Email',
      icon: <XpEmailIcon className="h-11 w-11" />,
      onActivate: handleEmailLaunch,
    },
    {
      id: 'connect_browser',
      label: 'Connect With Me',
      icon: <XpBrowserIcon className="h-11 w-11" />,
      onActivate: () => openApp('connect_browser'),
    },
    {
      id: 'linkedin_shortcut',
      label: 'LinkedIn',
      icon: <XpLinkedInIcon className="h-11 w-11" />,
      onActivate: () => handleOpenExternalUrl(CONNECT_CONTENT.contacts.linkedin),
    },
    {
      id: 'instagram_shortcut',
      label: 'Instagram',
      icon: <XpInstagramIcon className="h-11 w-11" />,
      onActivate: () => handleOpenExternalUrl(CONNECT_CONTENT.contacts.instagram),
    },
    {
      id: 'phone_shortcut',
      label: 'Phone',
      icon: <XpPhoneIcon className="h-11 w-11" />,
      onActivate: handlePhoneLaunch,
    },
    {
      id: 'pixel_catch_game',
      label: 'Pixel Catch',
      icon: <XpGameIcon className="h-11 w-11" />,
      onActivate: () => openApp('pixel_catch_game'),
    },
    {
      id: 'my_pictures',
      label: 'My Pictures',
      icon: <XpCameraIcon className="h-11 w-11" />,
      onActivate: () => openApp('my_pictures'),
    },
  ];

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      onClick={() => {
        setSelectedIconId(null);
        setStartMenuOpen(false);
      }}
    >
      {/* Iconic Windows XP Bliss Wallpaper */}
      <BlissWallpaper />

      {/* Desktop Workspace (above Taskbar) */}
      <main
        ref={workspaceRef}
        className="relative h-[calc(100%-36px)] w-full overflow-hidden p-3 sm:p-4"
        aria-label="Desktop Workspace"
      >
        {/* Column-wrapping icon arrangement: shifts icons to adjacent columns without scrollbars */}
        <div className="pointer-events-none flex h-full max-h-[520px] w-full flex-col flex-wrap content-start items-start gap-x-2 gap-y-2 overflow-hidden sm:gap-x-3 sm:gap-y-3">
          {desktopIcons.map((item) => (
            <DesktopIcon
              key={item.id}
              id={item.id}
              label={item.label}
              icon={item.icon}
              isSelected={selectedIconId === item.id}
              isMobile={isMobile}
              onSelect={(id) => {
                soundEngine.playClick();
                setSelectedIconId(id);
                setStartMenuOpen(false);
              }}
              onActivate={item.onActivate}
            />
          ))}
        </div>

        {/* Open Windows Layer */}
        {windows
          .filter((w) => w.isOpen)
          .map((win) => (
            <WindowFrame
              key={win.id}
              win={win}
              icon={getWindowIcon(win.id, true)}
              isMobile={isMobile}
              workspaceBounds={workspaceBounds}
              onFocus={focusWindow}
              onMinimize={minimizeWindow}
              onToggleMaximize={toggleMaximizeWindow}
              onClose={closeWindow}
              onUpdateGeometry={updateWindowGeometry}
            >
              {win.type === 'portfolio_explorer' && (
                <ExplorerWindow
                  onClose={() => closeWindow('portfolio_explorer')}
                  onNotify={showNotification}
                  targetProjectRequest={portfolioProjectRequest}
                />
              )}
              {win.type === 'about_explorer' && (
                <AboutWindow onOpenApp={openApp} />
              )}
              {win.type === 'experience' && (
                <ExperienceWindow
                  onOpenPortfolioProject={openPortfolioProject}
                  onNotify={showNotification}
                />
              )}
              {win.type === 'cv_notepad' && (
                <NotepadWindow
                  onClose={() => closeWindow('cv_notepad')}
                  onNotify={showNotification}
                />
              )}
              {win.type === 'connect_browser' && (
                <BrowserWindow onNotify={showNotification} />
              )}
              {win.type === 'pixel_catch_game' && (
                <PixelCatchWindow isWindowHidden={win.isMinimized} />
              )}
              {win.type === 'my_pictures' && <MyPicturesWindow />}
            </WindowFrame>
          ))}
      </main>

      {/* Post-ENTER System Notice Dialog (shown once per session) */}
      <SystemNoticeDialog
        isOpen={showSystemNotice}
        onContinue={() => {
          soundEngine.playClick();
          setShowSystemNotice(false);
        }}
      />

      {/* Start Menu */}
      <StartMenu
        isOpen={startMenuOpen}
        onClose={() => setStartMenuOpen(false)}
        onOpenApp={openApp}
        onUnsupportedAction={handleUnsupportedStartAction}
        onLogOff={onLogOff}
      />

      {/* Taskbar + System Tray + Live Digital Clock */}
      <Taskbar
        windows={windows}
        startMenuOpen={startMenuOpen}
        soundEnabled={soundEnabled}
        notification={notification}
        getWindowIcon={(app) => getWindowIcon(app, true)}
        onToggleStartMenu={() => {
          soundEngine.playClick();
          setStartMenuOpen((o) => !o);
        }}
        onTaskbarWindowClick={handleTaskbarWindowClick}
        onToggleSound={onToggleSound}
        onDismissNotification={() => setNotification(null)}
      />
    </div>
  );
};
