import { createContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { LayoutConfig, LayoutState, LayoutContextValue } from '@/types/layout';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useKeyboardShortcuts, createLayoutShortcuts } from '@/hooks/useKeyboardShortcuts';

const defaultConfig: LayoutConfig = {
  leftSidebar: {
    defaultWidth: 240,
    minWidth: 180,
    maxWidth: 400,
    defaultCollapsed: false,
    resizable: true,
  },
  rightSidebar: {
    defaultWidth: 320,
    minWidth: 240,
    maxWidth: 500,
    defaultCollapsed: true,
    resizable: true,
  },
  bottomBar: {
    defaultHeight: 32,
    minHeight: 28,
    maxHeight: 200,
    defaultCollapsed: false,
    resizable: false,
  },
  mainContent: {
    minWidth: 400,
    stackedHeaders: true,
  },
  theme: 'dark',
  persistState: true,
};

const defaultState: LayoutState = {
  leftSidebarWidth: defaultConfig.leftSidebar.defaultWidth,
  leftSidebarCollapsed: defaultConfig.leftSidebar.defaultCollapsed,
  rightSidebarWidth: defaultConfig.rightSidebar.defaultWidth,
  rightSidebarCollapsed: defaultConfig.rightSidebar.defaultCollapsed,
  bottomBarHeight: defaultConfig.bottomBar.defaultHeight,
  bottomBarCollapsed: defaultConfig.bottomBar.defaultCollapsed,
  theme: 'dark',
};

export const LayoutContext = createContext<LayoutContextValue | null>(null);

interface LayoutProviderProps {
  children: ReactNode;
  config?: Partial<LayoutConfig>;
}

export function LayoutProvider({ children, config: userConfig }: LayoutProviderProps) {
  const config: LayoutConfig = {
    ...defaultConfig,
    ...userConfig,
    leftSidebar: { ...defaultConfig.leftSidebar, ...userConfig?.leftSidebar },
    rightSidebar: { ...defaultConfig.rightSidebar, ...userConfig?.rightSidebar },
    bottomBar: { ...defaultConfig.bottomBar, ...userConfig?.bottomBar },
    mainContent: { ...defaultConfig.mainContent, ...userConfig?.mainContent },
  };

  const [persistedState, setPersistedState] = useLocalStorage<LayoutState>(
    'linear-layout-state',
    defaultState
  );

  const [state, setState] = useState<LayoutState>(
    config.persistState ? persistedState : defaultState
  );

  // Sync state to localStorage when it changes
  useEffect(() => {
    if (config.persistState) {
      setPersistedState(state);
    }
  }, [state, config.persistState, setPersistedState]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const toggleLeftSidebar = useCallback(() => {
    setState((prev) => ({ ...prev, leftSidebarCollapsed: !prev.leftSidebarCollapsed }));
  }, []);

  const toggleRightSidebar = useCallback(() => {
    setState((prev) => ({ ...prev, rightSidebarCollapsed: !prev.rightSidebarCollapsed }));
  }, []);

  const toggleBottomBar = useCallback(() => {
    setState((prev) => ({ ...prev, bottomBarCollapsed: !prev.bottomBarCollapsed }));
  }, []);

  const setLeftSidebarWidth = useCallback((width: number) => {
    setState((prev) => ({ ...prev, leftSidebarWidth: width }));
  }, []);

  const setRightSidebarWidth = useCallback((width: number) => {
    setState((prev) => ({ ...prev, rightSidebarWidth: width }));
  }, []);

  const setBottomBarHeight = useCallback((height: number) => {
    setState((prev) => ({ ...prev, bottomBarHeight: height }));
  }, []);

  const setTheme = useCallback((theme: 'light' | 'dark') => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  // Register keyboard shortcuts
  useKeyboardShortcuts(
    createLayoutShortcuts({
      toggleLeftSidebar,
      toggleRightSidebar,
      toggleBottomBar,
    })
  );

  const value: LayoutContextValue = {
    config,
    state,
    toggleLeftSidebar,
    toggleRightSidebar,
    toggleBottomBar,
    setLeftSidebarWidth,
    setRightSidebarWidth,
    setBottomBarHeight,
    setTheme,
  };

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
}
