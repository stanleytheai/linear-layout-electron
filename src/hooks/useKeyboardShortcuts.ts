import { useEffect, useCallback } from 'react';

interface ShortcutConfig {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  handler: () => void;
}

export function useKeyboardShortcuts(shortcuts: ShortcutConfig[]) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const modifierMatch =
          (shortcut.ctrlKey === undefined || event.ctrlKey === shortcut.ctrlKey) &&
          (shortcut.metaKey === undefined || event.metaKey === shortcut.metaKey) &&
          (shortcut.shiftKey === undefined || event.shiftKey === shortcut.shiftKey) &&
          (shortcut.altKey === undefined || event.altKey === shortcut.altKey);

        // Support both Ctrl and Cmd for cross-platform
        const ctrlOrMeta = event.ctrlKey || event.metaKey;
        const needsCtrlOrMeta = shortcut.ctrlKey || shortcut.metaKey;

        const keyMatch = event.key.toLowerCase() === shortcut.key.toLowerCase();

        if (keyMatch && (modifierMatch || (needsCtrlOrMeta && ctrlOrMeta))) {
          event.preventDefault();
          shortcut.handler();
          break;
        }
      }
    },
    [shortcuts]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}

// Predefined shortcuts helper
export function createLayoutShortcuts(handlers: {
  toggleLeftSidebar: () => void;
  toggleRightSidebar: () => void;
  toggleBottomBar: () => void;
}): ShortcutConfig[] {
  return [
    {
      key: '\\',
      ctrlKey: true,
      handler: handlers.toggleLeftSidebar,
    },
    {
      key: '\\',
      ctrlKey: true,
      shiftKey: true,
      handler: handlers.toggleRightSidebar,
    },
    {
      key: 'j',
      ctrlKey: true,
      handler: handlers.toggleBottomBar,
    },
  ];
}
