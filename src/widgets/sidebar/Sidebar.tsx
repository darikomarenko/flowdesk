import { useState } from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import { IconFolders, IconLayoutDashboard, IconSettings } from '@tabler/icons-react';
import styles from './Sidebar.module.scss';

const items = [
  { id: 'dashboard', label: 'Дашборд', icon: IconLayoutDashboard },
  { id: 'projects', label: 'Проекты', icon: IconFolders },
  { id: 'settings', label: 'Настройки', icon: IconSettings },
];

export function Sidebar() {
  const [active, setActive] = useState('dashboard');

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 'var(--sidebar-width)',
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 'var(--sidebar-width)',
          boxSizing: 'border-box',
          borderRight: '1px solid var(--border)',
          background: 'var(--surface)',
        },
      }}
    >
      <div className={styles.brand}>
        <span className={styles.mark} />
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          Flowdesk
        </Typography>
      </div>
      <List className={styles.nav}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <ListItemButton
              key={item.id}
              selected={active === item.id}
              onClick={() => setActive(item.id)}
              sx={{ borderRadius: 2, mb: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                <Icon size={20} stroke={1.75} />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Drawer>
  );
}
