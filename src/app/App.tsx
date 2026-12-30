import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { ProjectsPage } from '../pages/projects/ProjectsPage';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { NotFoundPage } from '../pages/not-found/NotFoundPage';
import { ProjectDetailsPage } from '../pages/projects/ProjectDetailsPage';
import { LoginPage } from '../pages/login/LoginPage';
import { AppLayout } from './layouts/AppLayout';
import { AppProviders } from './providers/AppProviders';
import { ProtectedRoute } from '../features/auth/ui/ProtectedRoute';
import { Route, Routes } from 'react-router';

export function App() {
  return (
    <AppProviders>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </AppProviders>
  );
}
