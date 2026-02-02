import {
  LayoutProvider,
  LayoutContainer,
  LeftSidebar,
  RightSidebar,
  MainContent,
  BottomBar,
  MenuSection,
  MenuItem,
  StackedHeader,
  ContentArea,
  Panel,
} from '@/components/Layout';
import { useLayout } from '@/hooks/useLayout';
import { Button } from '@/components/common';
import {
  HomeIcon,
  InboxIcon,
  IssuesIcon,
  ProjectsIcon,
  ViewsIcon,
  TeamIcon,
  SearchIcon,
  PlusIcon,
  SidebarLeftIcon,
  SidebarRightIcon,
  FolderIcon,
  DocumentIcon,
  SunIcon,
  MoonIcon,
} from '@/components/common/Icons';
import '@/styles/global.css';

function AppContent() {
  const { state, toggleLeftSidebar, toggleRightSidebar, setTheme } = useLayout();

  const handleThemeToggle = () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <LayoutContainer
      leftSidebar={
        <LeftSidebar
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 6,
                  background: 'linear-gradient(135deg, #5e6ad2 0%, #8e5ae2 100%)',
                }}
              />
              <span style={{ fontWeight: 600 }}>Workspace</span>
            </div>
          }
          footer={
            <div style={{ display: 'flex', gap: '4px' }}>
              <Button
                variant="ghost"
                size="small"
                icon={state.theme === 'dark' ? <SunIcon size={14} /> : <MoonIcon size={14} />}
                iconOnly
                onClick={handleThemeToggle}
                title="Toggle theme"
              />
            </div>
          }
        >
          <MenuSection>
            <MenuItem label="Home" icon={<HomeIcon size={16} />} />
            <MenuItem label="Inbox" icon={<InboxIcon size={16} />} badge={3} />
            <MenuItem label="My Issues" icon={<IssuesIcon size={16} />} active />
          </MenuSection>

          <MenuSection title="Workspace" collapsible>
            <MenuItem label="Projects" icon={<ProjectsIcon size={16} />}>
              <MenuItem label="Frontend" icon={<FolderIcon size={14} />} indent={1} />
              <MenuItem label="Backend" icon={<FolderIcon size={14} />} indent={1} />
              <MenuItem label="Mobile" icon={<FolderIcon size={14} />} indent={1} />
            </MenuItem>
            <MenuItem label="Views" icon={<ViewsIcon size={16} />} />
            <MenuItem label="Teams" icon={<TeamIcon size={16} />}>
              <MenuItem label="Engineering" indent={1} />
              <MenuItem label="Design" indent={1} />
              <MenuItem label="Product" indent={1} />
            </MenuItem>
          </MenuSection>

          <MenuSection title="Favorites" collapsible defaultCollapsed>
            <MenuItem label="Sprint Planning" icon={<DocumentIcon size={16} />} />
            <MenuItem label="Roadmap 2024" icon={<DocumentIcon size={16} />} />
          </MenuSection>
        </LeftSidebar>
      }
      rightSidebar={
        <RightSidebar
          header={
            <span style={{ fontWeight: 500 }}>Details</span>
          }
        >
          <Panel
            tabs={[
              {
                id: 'details',
                title: 'Details',
                content: (
                  <div style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    <p style={{ marginBottom: '16px' }}>Select an item to view its details.</p>
                    <p>This panel can be used to display:</p>
                    <ul style={{ listStyle: 'disc', marginLeft: '20px', marginTop: '8px' }}>
                      <li>Item properties</li>
                      <li>Activity history</li>
                      <li>Comments</li>
                      <li>Related items</li>
                    </ul>
                  </div>
                ),
              },
              {
                id: 'activity',
                title: 'Activity',
                content: (
                  <div style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    <p>No recent activity.</p>
                  </div>
                ),
              },
            ]}
          />
        </RightSidebar>
      }
      bottomBar={
        <BottomBar
          leftContent={
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: 'var(--color-text-tertiary)' }}>⌘+\</span>
              <span>Toggle sidebar</span>
            </span>
          }
          centerContent={
            <span>Ready</span>
          }
          rightContent={
            <span style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <span>v1.0.0</span>
            </span>
          }
        />
      }
    >
      <MainContent
        header={
          <StackedHeader
            breadcrumbs={[
              { id: 'workspace', label: 'Workspace', onClick: () => console.log('Workspace') },
              { id: 'projects', label: 'Projects', onClick: () => console.log('Projects') },
            ]}
            title="My Issues"
            titleIcon={<IssuesIcon size={24} />}
            subtitle="12 issues"
            actions={
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button variant="ghost" size="small" icon={<SearchIcon size={14} />} iconOnly title="Search" />
                <Button
                  variant="ghost"
                  size="small"
                  icon={<SidebarLeftIcon size={14} />}
                  iconOnly
                  onClick={toggleLeftSidebar}
                  title="Toggle left sidebar (⌘+\)"
                />
                <Button
                  variant="ghost"
                  size="small"
                  icon={<SidebarRightIcon size={14} />}
                  iconOnly
                  onClick={toggleRightSidebar}
                  title="Toggle right sidebar (⌘+Shift+\)"
                />
                <Button variant="primary" size="small" icon={<PlusIcon size={14} />}>
                  New Issue
                </Button>
              </div>
            }
          />
        }
      >
        <ContentArea padding="medium">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              minHeight: '400px',
              color: 'var(--color-text-tertiary)',
              textAlign: 'center',
            }}
          >
            <IssuesIcon size={48} />
            <h2
              style={{
                marginTop: '16px',
                fontSize: 'var(--font-size-xl)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--color-text-secondary)',
              }}
            >
              Main Content Area
            </h2>
            <p style={{ marginTop: '8px', maxWidth: '400px', lineHeight: 1.5 }}>
              This is where your main content will be displayed. The layout supports collapsible sidebars,
              resizable panels, and keyboard shortcuts.
            </p>
            <div style={{ marginTop: '24px', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button variant="secondary" size="small" onClick={toggleLeftSidebar}>
                Toggle Left (⌘+\)
              </Button>
              <Button variant="secondary" size="small" onClick={toggleRightSidebar}>
                Toggle Right (⌘+⇧+\)
              </Button>
            </div>
          </div>
        </ContentArea>
      </MainContent>
    </LayoutContainer>
  );
}

export default function App() {
  return (
    <LayoutProvider>
      <AppContent />
    </LayoutProvider>
  );
}
