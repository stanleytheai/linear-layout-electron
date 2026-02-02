import { ReactNode } from 'react';
import styles from './ContentArea.module.css';

interface ContentAreaProps {
  children?: ReactNode;
  padding?: 'none' | 'small' | 'medium' | 'large';
  maxWidth?: number | string;
  centered?: boolean;
}

export function ContentArea({
  children,
  padding = 'medium',
  maxWidth,
  centered = false,
}: ContentAreaProps) {
  const paddingClass = styles[`padding-${padding}`];

  return (
    <div
      className={`${styles.content} ${paddingClass} ${centered ? styles.centered : ''}`}
      style={{ maxWidth: maxWidth || undefined }}
    >
      {children}
    </div>
  );
}
