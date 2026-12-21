import type { ReactNode } from 'react';

import { Header } from '../../widgets/header/Header';
import { Sidebar } from '../../widgets/sidebar/Sidebar';

import styles from './AppLayout.module.scss';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <Header />
      </div>

      <div className={styles.content}>
        <div className={styles.sidebar}>
          <Sidebar />
        </div>

        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
