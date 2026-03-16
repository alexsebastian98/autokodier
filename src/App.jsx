import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/layout/Layout';
import DashboardPage from './pages/Dashboard';
import CoderPage from './pages/Coder';
import HistoryPage from './pages/History';
import AnalyticsPage from './pages/Analytics';
import ToastProvider from './components/ui/ToastProvider';

function App() {
  return (
    <>
      <ToastProvider />
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="coder" element={<CoderPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
