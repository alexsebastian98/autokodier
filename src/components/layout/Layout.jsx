import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';

function AppLayout() {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[18rem_1fr]">
      <Sidebar />

      <main className="p-4 sm:p-6 lg:p-8">
        <TopBar />
        <div className="animate-fadeUp">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
