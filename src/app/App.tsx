import { DashboardPage } from '../pages/dashboard/DashBoardPage';
import { AppProviders } from './providers/AppProviders';

export function App() {
  return (
    <AppProviders>
      <DashboardPage />
    </AppProviders>
  );
}
