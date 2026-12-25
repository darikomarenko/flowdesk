import { useState } from 'react';
import { Outlet } from 'react-router';
import { useMediaQuery } from '@mui/material';

import { Header } from '../../widgets/header/Header';
import { Sidebar } from '../../widgets/sidebar/Sidebar';

import styles from './AppLayout.module.scss';

export function AppLayout() {
  const isMobile = useMediaQuery('(max-width: 899px)');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenuOpen = () => setMobileMenuOpen(true);
  const handleMenuClose = () => setMobileMenuOpen(false);

  return (
    <div className={styles.layout}>
      <div className={styles.header}>
        <Header onMenuClick={handleMenuOpen} showMenuButton={isMobile} />
      </div>

      <div className={styles.content}>
        <div className={styles.sidebar}>
          <Sidebar isMobile={isMobile} mobileOpen={mobileMenuOpen} onClose={handleMenuClose} />
        </div>

        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
