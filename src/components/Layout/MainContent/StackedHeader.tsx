import { ReactNode } from 'react';
import styles from './StackedHeader.module.css';

interface BreadcrumbItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
}

interface StackedHeaderProps {
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  titleIcon?: ReactNode;
  subtitle?: string;
  actions?: ReactNode;
  tabs?: ReactNode;
}

export function StackedHeader({
  breadcrumbs,
  title,
  titleIcon,
  subtitle,
  actions,
  tabs,
}: StackedHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.topRow}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className={styles.breadcrumbs}>
            {breadcrumbs.map((item, index) => (
              <span key={item.id} className={styles.breadcrumbItem}>
                {index > 0 && <span className={styles.separator}>/</span>}
                <button
                  className={styles.breadcrumbButton}
                  onClick={item.onClick}
                  type="button"
                >
                  {item.icon && <span className={styles.breadcrumbIcon}>{item.icon}</span>}
                  <span>{item.label}</span>
                </button>
              </span>
            ))}
          </nav>
        )}
      </div>
      <div className={styles.titleRow}>
        <div className={styles.titleSection}>
          {titleIcon && <span className={styles.titleIcon}>{titleIcon}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {tabs && <div className={styles.tabs}>{tabs}</div>}
    </div>
  );
}
