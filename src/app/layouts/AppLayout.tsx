import { Outlet } from 'react-router';

import { Header } from '../../widgets/header/Header';
import { Sidebar } from '../../widgets/sidebar/Sidebar';

import styles from './AppLayout.module.scss';

export function AppLayout() {
  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <Header />
      </div>

      <div className={styles.content}>
        <div className={styles.sidebar}>
          <Sidebar />
        </div>

        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
