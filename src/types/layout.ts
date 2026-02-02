import { ReactNode } from 'react';

export interface SidebarConfig {
  defaultWidth: number;
  minWidth: number;
  maxWidth: number;
  defaultCollapsed: boolean;
  resizable: boolean;
}

export interface BottomBarConfig {
  defaultHeight: number;
  minHeight: number;
  maxHeight: number;
  defaultCollapsed: boolean;
  resizable: boolean;
}

export interface MainContentConfig {
  minWidth: number;
  stackedHeaders: boolean;
}

export interface LayoutConfig {
  leftSidebar: SidebarConfig;
  rightSidebar: SidebarConfig;
  bottomBar: BottomBarConfig;
  mainContent: MainContentConfig;
  theme: 'light' | 'dark' | 'system';
  persistState: boolean;
}

export interface LayoutState {
  leftSidebarWidth: number;
  leftSidebarCollapsed: boolean;
  rightSidebarWidth: number;
  rightSidebarCollapsed: boolean;
  bottomBarHeight: number;
  bottomBarCollapsed: boolean;
  theme: 'light' | 'dark';
}

export interface LayoutContextValue {
  config: LayoutConfig;
  state: LayoutState;
  toggleLeftSidebar: () => void;
  toggleRightSidebar: () => void;
  toggleBottomBar: () => void;
  setLeftSidebarWidth: (width: number) => void;
  setRightSidebarWidth: (width: number) => void;
  setBottomBarHeight: (height: number) => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

// Menu item types for sidebars
export interface MenuItemData {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  onClick?: () => void;
  children?: MenuItemData[];
  active?: boolean;
  disabled?: boolean;
}

export interface MenuSectionData {
  id: string;
  title?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  items: MenuItemData[];
}

// Stacked header types
export interface StackedHeaderItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
}

export interface StackedHeaderConfig {
  items: StackedHeaderItem[];
  actions?: ReactNode;
  subtitle?: string;
}

// Panel types for right sidebar
export interface PanelData {
  id: string;
  title: string;
  icon?: ReactNode;
  content: ReactNode;
}

// Bottom bar item types
export interface BottomBarItem {
  id: string;
  content: ReactNode;
  position: 'left' | 'center' | 'right';
}
