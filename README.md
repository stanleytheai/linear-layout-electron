# Linear Layout Electron

A highly modular, configurable layout system for Electron applications, inspired by Linear's design patterns. Built with React and TypeScript.

## Features

- **Modular Components**: Each layout region (sidebars, main content, bottom bar) is independent and reusable
- **Fully Configurable**: Customize dimensions, behavior, and appearance through a simple configuration API
- **Keyboard Shortcuts**: Built-in support for common layout operations
- **Resizable Panels**: Drag-to-resize functionality for sidebars
- **Persistent State**: Layout preferences automatically saved to localStorage
- **Dark/Light Themes**: Full theme support with CSS variables
- **Linear-style UX**: Stacked headers, collapsible menus, and context panels

## Layout Regions

```
┌─────────────────────────────────────────────────────────────┐
│                    [Title Bar / Drag Region]                │
├────────────┬────────────────────────────────┬───────────────┤
│            │     Stacked Header             │               │
│   Left     │  ┌─────────────────────────┐   │    Right      │
│  Sidebar   │  │    Breadcrumbs          │   │   Sidebar     │
│            │  │    Title + Actions      │   │   (Context)   │
│  (Nav)     │  └─────────────────────────┘   │               │
│            │                                │               │
│            │       Main Content Area        │               │
│            │                                │               │
│            │                                │               │
├────────────┴────────────────────────────────┴───────────────┤
│                      Bottom Bar                             │
└─────────────────────────────────────────────────────────────┘
```

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/linear-layout-electron.git
cd linear-layout-electron

# Install dependencies
npm install

# Start development server
npm run dev
```

## Usage

### Basic Setup

```tsx
import {
  LayoutProvider,
  LayoutContainer,
  LeftSidebar,
  RightSidebar,
  MainContent,
  BottomBar,
} from '@/components/Layout';

function App() {
  return (
    <LayoutProvider>
      <LayoutContainer
        leftSidebar={<LeftSidebar>Navigation</LeftSidebar>}
        rightSidebar={<RightSidebar>Context Panel</RightSidebar>}
        bottomBar={<BottomBar>Status Bar</BottomBar>}
      >
        <MainContent>Your content here</MainContent>
      </LayoutContainer>
    </LayoutProvider>
  );
}
```

### Custom Configuration

```tsx
<LayoutProvider
  config={{
    leftSidebar: {
      defaultWidth: 280,
      minWidth: 200,
      maxWidth: 400,
      defaultCollapsed: false,
      resizable: true,
    },
    rightSidebar: {
      defaultWidth: 350,
      minWidth: 250,
      maxWidth: 500,
      defaultCollapsed: true,
      resizable: true,
    },
    bottomBar: {
      defaultHeight: 32,
      defaultCollapsed: false,
    },
    theme: 'dark',
    persistState: true,
  }}
>
  {/* Your app */}
</LayoutProvider>
```

### Using the Layout Hook

```tsx
import { useLayout } from '@/hooks/useLayout';

function MyComponent() {
  const {
    state,
    toggleLeftSidebar,
    toggleRightSidebar,
    toggleBottomBar,
    setTheme,
  } = useLayout();

  return (
    <button onClick={toggleLeftSidebar}>
      {state.leftSidebarCollapsed ? 'Show' : 'Hide'} Sidebar
    </button>
  );
}
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd/Ctrl + \` | Toggle left sidebar |
| `Cmd/Ctrl + Shift + \` | Toggle right sidebar |
| `Cmd/Ctrl + J` | Toggle bottom bar |

## Components

### LeftSidebar
Navigation sidebar with collapsible menu sections.

```tsx
<LeftSidebar header={<Logo />} footer={<UserMenu />}>
  <MenuSection title="Navigation" collapsible>
    <MenuItem label="Home" icon={<HomeIcon />} />
    <MenuItem label="Settings" icon={<SettingsIcon />} />
  </MenuSection>
</LeftSidebar>
```

### RightSidebar
Context panel for displaying details, properties, or activity.

```tsx
<RightSidebar header={<span>Details</span>}>
  <Panel
    tabs={[
      { id: 'details', title: 'Details', content: <DetailsView /> },
      { id: 'activity', title: 'Activity', content: <ActivityView /> },
    ]}
  />
</RightSidebar>
```

### MainContent with StackedHeader
Linear-style main content area with breadcrumb navigation.

```tsx
<MainContent
  header={
    <StackedHeader
      breadcrumbs={[
        { id: 'home', label: 'Home' },
        { id: 'projects', label: 'Projects' },
      ]}
      title="My Project"
      subtitle="12 items"
      actions={<ActionButtons />}
    />
  }
>
  <ContentArea padding="medium">
    {/* Your content */}
  </ContentArea>
</MainContent>
```

### BottomBar
Status bar with left, center, and right sections.

```tsx
<BottomBar
  leftContent={<span>Ready</span>}
  centerContent={<span>main.tsx</span>}
  rightContent={<span>UTF-8</span>}
/>
```

## Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── LayoutProvider.tsx    # Context provider
│   │   ├── LayoutContainer.tsx   # Main container
│   │   ├── LeftSidebar/          # Navigation sidebar
│   │   ├── RightSidebar/         # Context panel
│   │   ├── MainContent/          # Main content area
│   │   ├── BottomBar/            # Status bar
│   │   └── Resizer/              # Resize handles
│   └── common/                   # Shared components
├── hooks/
│   ├── useLayout.ts              # Layout context hook
│   ├── useKeyboardShortcuts.ts   # Keyboard handling
│   ├── useResizable.ts           # Resize logic
│   └── useLocalStorage.ts        # State persistence
├── types/
│   └── layout.ts                 # TypeScript definitions
└── styles/
    ├── variables.css             # CSS variables
    └── global.css                # Global styles
```

## Building for Production

```bash
# Build both renderer and main process
npm run build

# Start the production app
npm start
```

## License

MIT
