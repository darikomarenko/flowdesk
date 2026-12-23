import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { ProjectsPage } from '../pages/projects/ProjectsPage';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { AppLayout } from './layouts/AppLayout';
import { AppProviders } from './providers/AppProviders';
import { Route, Routes } from 'react-router';

export function App() {
  return (
    <AppProviders>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </AppProviders>
  );
}
