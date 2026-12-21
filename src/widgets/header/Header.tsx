import { AppBar, Toolbar, Typography } from '@mui/material';
import styles from './Header.module.scss';

export function Header() {
  return (
    <AppBar position="sticky" color="inherit" elevation={0} className={styles.header}>
      <Toolbar sx={{ minHeight: 'var(--header-height)', px: 3 }}>
        <Typography variant="h6" component="h1">
          Дашборд
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
