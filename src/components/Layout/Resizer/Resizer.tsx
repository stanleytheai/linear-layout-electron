import { CSSProperties } from 'react';
import styles from './Resizer.module.css';

interface ResizerProps {
  direction: 'horizontal' | 'vertical';
  onMouseDown: (event: React.MouseEvent) => void;
  isResizing?: boolean;
  style?: CSSProperties;
}

export function Resizer({ direction, onMouseDown, isResizing, style }: ResizerProps) {
  return (
    <div
      className={`${styles.resizer} ${styles[direction]} ${isResizing ? styles.active : ''}`}
      onMouseDown={onMouseDown}
      style={style}
    >
      <div className={styles.handle} />
    </div>
  );
}
