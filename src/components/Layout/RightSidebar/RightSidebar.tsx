import { ReactNode } from 'react';
import { useLayout } from '@/hooks/useLayout';
import { useResizable } from '@/hooks/useResizable';
import { Resizer } from '../Resizer';
import styles from './RightSidebar.module.css';

interface RightSidebarProps {
  children?: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}

export function RightSidebar({ children, header, footer }: RightSidebarProps) {
  const { config, state, setRightSidebarWidth } = useLayout();

  const { size, isResizing, handleMouseDown } = useResizable({
    initialSize: state.rightSidebarWidth,
    minSize: config.rightSidebar.minWidth,
    maxSize: config.rightSidebar.maxWidth,
    direction: 'horizontal',
    reverse: true,
    onResize: setRightSidebarWidth,
  });

  if (state.rightSidebarCollapsed) {
    return null;
  }

  return (
    <aside
      className={styles.sidebar}
      style={{ width: size }}
    >
      {config.rightSidebar.resizable && (
        <Resizer
          direction="horizontal"
          onMouseDown={handleMouseDown}
          isResizing={isResizing}
          style={{ left: 0 }}
        />
      )}
      {header && <div className={styles.header}>{header}</div>}
      <div className={styles.content}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </aside>
  );
}
