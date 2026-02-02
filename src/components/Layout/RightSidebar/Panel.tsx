import { ReactNode, useState } from 'react';
import styles from './Panel.module.css';

interface PanelTab {
  id: string;
  title: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface PanelProps {
  tabs?: PanelTab[];
  defaultTab?: string;
  children?: ReactNode;
}

export function Panel({ tabs, defaultTab, children }: PanelProps) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs?.[0]?.id);

  if (!tabs || tabs.length === 0) {
    return <div className={styles.panel}>{children}</div>;
  }

  const activePanel = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className={styles.panel}>
      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}
            type="button"
          >
            {tab.icon && <span className={styles.tabIcon}>{tab.icon}</span>}
            <span className={styles.tabTitle}>{tab.title}</span>
          </button>
        ))}
      </div>
      <div className={styles.content}>{activePanel?.content}</div>
    </div>
  );
}
