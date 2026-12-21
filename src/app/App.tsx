import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { AppLayout } from './layouts/AppLayout';
import { AppProviders } from './providers/AppProviders';

export function App() {
  return (
    <AppProviders>
      <AppLayout>
        <DashboardPage />
      </AppLayout>
    </AppProviders>
  );
}
