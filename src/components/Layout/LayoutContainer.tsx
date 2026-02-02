import { ReactNode } from 'react';
import styles from './LayoutContainer.module.css';

interface LayoutContainerProps {
  leftSidebar?: ReactNode;
  rightSidebar?: ReactNode;
  bottomBar?: ReactNode;
  children: ReactNode;
}

export function LayoutContainer({
  leftSidebar,
  rightSidebar,
  bottomBar,
  children,
}: LayoutContainerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.body}>
        {leftSidebar}
        <div className={styles.mainArea}>{children}</div>
        {rightSidebar}
      </div>
      {bottomBar}
    </div>
  );
}
