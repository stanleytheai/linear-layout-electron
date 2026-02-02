import { useState, ReactNode } from 'react';
import styles from './MenuItem.module.css';

interface MenuItemProps {
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children?: ReactNode;
  indent?: number;
}

export function MenuItem({
  label,
  icon,
  badge,
  active = false,
  disabled = false,
  onClick,
  children,
  indent = 0,
}: MenuItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasChildren = Boolean(children);

  const handleClick = () => {
    if (disabled) return;
    if (hasChildren) {
      setIsExpanded(!isExpanded);
    }
    onClick?.();
  };

  return (
    <div className={styles.container}>
      <button
        className={`${styles.item} ${active ? styles.active : ''} ${disabled ? styles.disabled : ''}`}
        onClick={handleClick}
        disabled={disabled}
        type="button"
        style={{ paddingLeft: `${16 + indent * 12}px` }}
      >
        {hasChildren && (
          <span className={`${styles.expandIcon} ${isExpanded ? styles.expanded : ''}`}>
            <ChevronIcon />
          </span>
        )}
        {icon && <span className={styles.icon}>{icon}</span>}
        <span className={styles.label}>{label}</span>
        {badge !== undefined && <span className={styles.badge}>{badge}</span>}
      </button>
      {hasChildren && isExpanded && (
        <div className={styles.children}>{children}</div>
      )}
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
