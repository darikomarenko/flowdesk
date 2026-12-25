import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { IconMenu2 } from '@tabler/icons-react';
import styles from './Header.module.scss';

interface HeaderProps {
  onMenuClick: () => void;
  showMenuButton: boolean;
}

export function Header({ onMenuClick, showMenuButton }: HeaderProps) {
  return (
    <AppBar position="sticky" color="inherit" elevation={0} className={styles.header}>
      <Toolbar sx={{ minHeight: 'var(--header-height)', px: 3, gap: 2 }}>
        {showMenuButton && (
          <IconButton onClick={onMenuClick} aria-label="Открыть меню">
            <IconMenu2 size={22} />
          </IconButton>
        )}

        <Typography variant="h6" component="h1">
          Дашборд
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
