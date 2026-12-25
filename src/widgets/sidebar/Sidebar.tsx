import { NavLink } from 'react-router';
import type { TablerIcon } from '@tabler/icons-react';
import {
  Drawer,
  List,
  ListItemIcon,
  ListItemText,
  Typography,
  ListItemButton,
} from '@mui/material';
import { IconFolders, IconLayoutDashboard, IconSettings } from '@tabler/icons-react';
import styles from './Sidebar.module.scss';

const items: SidebarItem[] = [
  { id: 'dashboard', label: 'Дашборд', icon: IconLayoutDashboard, path: '/', end: true },
  { id: 'projects', label: 'Проекты', icon: IconFolders, path: '/projects' },
  { id: 'settings', label: 'Настройки', icon: IconSettings, path: '/settings' },
];

type SidebarItem = {
  id: string;
  label: string;
  icon: TablerIcon;
  path: string;
  end?: boolean;
};

interface SidebarProps {
  isMobile: boolean;
  mobileOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isMobile, mobileOpen, onClose }: SidebarProps) {
  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={isMobile ? mobileOpen : true}
      onClose={onClose}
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
      <nav aria-label="Основная навигация">
        <List className={styles.nav}>
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.id} to={item.path} end={item.end} onClick={onClose}>
                {({ isActive }) => (
                  <ListItemButton selected={isActive}>
                    <ListItemIcon>
                      <Icon size={20} stroke={1.75} />
                    </ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItemButton>
                )}
              </NavLink>
            );
          })}
        </List>
      </nav>
    </Drawer>
  );
}
