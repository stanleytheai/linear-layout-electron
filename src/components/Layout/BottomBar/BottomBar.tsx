import { ReactNode } from 'react';
import { useLayout } from '@/hooks/useLayout';
import styles from './BottomBar.module.css';

interface BottomBarProps {
  leftContent?: ReactNode;
  centerContent?: ReactNode;
  rightContent?: ReactNode;
  children?: ReactNode;
}

export function BottomBar({ leftContent, centerContent, rightContent, children }: BottomBarProps) {
  const { state } = useLayout();

  if (state.bottomBarCollapsed) {
    return null;
  }

  return (
    <footer className={styles.bar} style={{ height: state.bottomBarHeight }}>
      {children ? (
        children
      ) : (
        <>
          <div className={styles.left}>{leftContent}</div>
          <div className={styles.center}>{centerContent}</div>
          <div className={styles.right}>{rightContent}</div>
        </>
      )}
    </footer>
  );
}
