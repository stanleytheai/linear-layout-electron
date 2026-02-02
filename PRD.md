# Linear-Style Modular Layout System - Product Requirements Document

## Overview

A highly modular, configurable layout system built with Electron and React, inspired by Linear's design patterns. This system provides generic containers that can be extended to support any application content.

## Goals

1. **Modularity**: Each layout component is independent and reusable
2. **Configurability**: All aspects of the layout can be configured at runtime
3. **Extensibility**: Easy to add new components and features
4. **Linear-inspired UX**: Follows Linear's proven layout patterns

## Core Layout Components

### 1. Left Sidebar (Navigation Menu)
- Collapsible/expandable (keyboard shortcut: `Cmd/Ctrl + \`)
- Supports multiple sections with headers
- Menu items with icons, labels, and optional badges
- Nested menu items support
- Configurable width (min/max/default)
- Drag-to-resize capability

### 2. Right Sidebar (Context Panel)
- Collapsible/expandable (keyboard shortcut: `Cmd/Ctrl + Shift + \`)
- Context-aware content area
- Multiple panel support with tabs
- Configurable width
- Drag-to-resize capability

### 3. Main Content Area
- Stacked headers (Linear-style breadcrumb navigation)
- Scrollable content area
- Support for multiple views/tabs
- Header actions area
- Sub-navigation support

### 4. Bottom Context Bar
- Collapsible/expandable
- Status indicators
- Action buttons
- Breadcrumb/path display
- Configurable height

## Technical Architecture

### State Management
- React Context for layout state
- Persistent preferences (localStorage)
- Keyboard shortcuts integration

### Component Structure
```
src/
├── components/
│   ├── Layout/
│   │   ├── LayoutProvider.tsx      # Context provider
│   │   ├── LayoutContainer.tsx     # Main container
│   │   ├── LeftSidebar/
│   │   │   ├── LeftSidebar.tsx
│   │   │   ├── MenuSection.tsx
│   │   │   ├── MenuItem.tsx
│   │   │   └── index.ts
│   │   ├── RightSidebar/
│   │   │   ├── RightSidebar.tsx
│   │   │   ├── Panel.tsx
│   │   │   └── index.ts
│   │   ├── MainContent/
│   │   │   ├── MainContent.tsx
│   │   │   ├── StackedHeader.tsx
│   │   │   ├── ContentArea.tsx
│   │   │   └── index.ts
│   │   ├── BottomBar/
│   │   │   ├── BottomBar.tsx
│   │   │   └── index.ts
│   │   └── Resizer/
│   │       └── Resizer.tsx
│   └── common/
│       ├── Icon.tsx
│       └── Tooltip.tsx
├── hooks/
│   ├── useLayout.ts
│   ├── useKeyboardShortcuts.ts
│   └── useResizable.ts
├── types/
│   └── layout.ts
└── styles/
    └── variables.css
```

### Configuration API

```typescript
interface LayoutConfig {
  leftSidebar: {
    defaultWidth: number;
    minWidth: number;
    maxWidth: number;
    defaultCollapsed: boolean;
    resizable: boolean;
  };
  rightSidebar: {
    defaultWidth: number;
    minWidth: number;
    maxWidth: number;
    defaultCollapsed: boolean;
    resizable: boolean;
  };
  bottomBar: {
    defaultHeight: number;
    minHeight: number;
    maxHeight: number;
    defaultCollapsed: boolean;
    resizable: boolean;
  };
  mainContent: {
    minWidth: number;
    stackedHeaders: boolean;
  };
  theme: 'light' | 'dark' | 'system';
  persistState: boolean;
}
```

## Styling Approach

- CSS Variables for theming
- CSS Modules for component isolation
- Dark/Light theme support
- Smooth transitions and animations
- Responsive considerations

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + \` | Toggle left sidebar |
| `Cmd/Ctrl + Shift + \` | Toggle right sidebar |
| `Cmd/Ctrl + J` | Toggle bottom bar |
| `Cmd/Ctrl + Shift + F` | Focus search (future) |

## Success Criteria

1. All four layout regions render correctly
2. Sidebars collapse/expand smoothly
3. Resize handles work correctly
4. State persists across sessions
5. Keyboard shortcuts function properly
6. Dark/light theme support works
7. Layout is fully responsive to window resizing

## Out of Scope (for initial version)

- Actual application content
- Authentication
- Data persistence beyond layout state
- Complex routing
