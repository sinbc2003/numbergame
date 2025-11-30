import { Outlet } from 'react-router-dom';
import { TopNav } from './components/TopNav';

export function App() {
  return (
    <div className="app-shell">
      <TopNav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

