import { useState, ReactNode } from 'react';
import styles from './MenuSection.module.css';

interface MenuSectionProps {
  title?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  children: ReactNode;
}

export function MenuSection({
  title,
  collapsible = false,
  defaultCollapsed = false,
  children,
}: MenuSectionProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);

  const handleToggle = () => {
    if (collapsible) {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <div className={styles.section}>
      {title && (
        <button
          className={`${styles.header} ${collapsible ? styles.collapsible : ''}`}
          onClick={handleToggle}
          type="button"
        >
          {collapsible && (
            <span className={`${styles.chevron} ${isCollapsed ? styles.collapsed : ''}`}>
              <ChevronIcon />
            </span>
          )}
          <span className={styles.title}>{title}</span>
        </button>
      )}
      {!isCollapsed && <div className={styles.content}>{children}</div>}
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
      <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
