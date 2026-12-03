export type AppType =
  | 'portfolio_explorer'
  | 'about_explorer'
  | 'experience'
  | 'cv_notepad'
  | 'connect_browser'
  | 'pixel_catch_game'
  | 'my_pictures';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: AppType;
  type: AppType;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  previousPosition: WindowPosition;
  previousSize: WindowSize;
  isActive: boolean;
}

export interface TrayNotification {
  id: number;
  title: string;
  message: string;
}
