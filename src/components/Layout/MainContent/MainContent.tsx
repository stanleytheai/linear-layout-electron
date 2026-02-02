import { ReactNode } from 'react';
import styles from './MainContent.module.css';

interface MainContentProps {
  children?: ReactNode;
  header?: ReactNode;
}

export function MainContent({ children, header }: MainContentProps) {
  return (
    <main className={styles.main}>
      {header && <div className={styles.headerArea}>{header}</div>}
      <div className={styles.content}>{children}</div>
    </main>
  );
}
