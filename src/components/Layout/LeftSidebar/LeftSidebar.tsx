import { ReactNode } from 'react';
import { useLayout } from '@/hooks/useLayout';
import { useResizable } from '@/hooks/useResizable';
import { Resizer } from '../Resizer';
import styles from './LeftSidebar.module.css';

interface LeftSidebarProps {
  children?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}

export function LeftSidebar({ children, header, footer }: LeftSidebarProps) {
  const { config, state, setLeftSidebarWidth } = useLayout();

  const { size, isResizing, handleMouseDown } = useResizable({
    initialSize: state.leftSidebarWidth,
    minSize: config.leftSidebar.minWidth,
    maxSize: config.leftSidebar.maxWidth,
    direction: 'horizontal',
    onResize: setLeftSidebarWidth,
  });

  if (state.leftSidebarCollapsed) {
    return null;
  }

  return (
    <aside
      className={styles.sidebar}
      style={{ width: size }}
    >
      {header && <div className={styles.header}>{header}</div>}
      <div className={styles.content}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
      {config.leftSidebar.resizable && (
        <Resizer
          direction="horizontal"
          onMouseDown={handleMouseDown}
          isResizing={isResizing}
          style={{ right: 0 }}
        />
      )}
    </aside>
  );
}
