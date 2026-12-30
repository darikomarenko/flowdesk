import { AppBar, Toolbar, Typography, IconButton, Button } from '@mui/material';
import { IconMenu2, IconLogout } from '@tabler/icons-react';
import { useNavigate } from 'react-router';
import { useAuthStore } from '../../features/auth/model/authStore';

import styles from './Header.module.scss';

interface HeaderProps {
  onMenuClick: () => void;
  showMenuButton: boolean;
}

export function Header({ onMenuClick, showMenuButton }: HeaderProps) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const onLogoutClick = () => {
    logout();
    navigate('/login');
  };
  return (
    <AppBar position="sticky" color="inherit" elevation={0} className={styles.header}>
      <Toolbar sx={{ minHeight: 'var(--header-height)', px: 3, gap: 2 }}>
        {showMenuButton && (
          <IconButton onClick={onMenuClick} aria-label="Открыть меню">
            <IconMenu2 size={22} />
          </IconButton>
        )}

        <Typography variant="h6" component="h1">
          Dashboard
        </Typography>

        <div className={styles.actions}>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<IconLogout size={18} />}
            className={styles.logoutButton}
            onClick={onLogoutClick}
          >
            Logout
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
