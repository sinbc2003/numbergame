import { createBrowserRouter } from 'react-router-dom';
import { App } from '../App';
import { Home } from '../pages/Home';
import { Dashboard } from '../pages/Dashboard';
import { Tournament } from '../pages/Tournament';
import { Login } from '../pages/Login';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'tournament', element: <Tournament /> },
      { path: 'login', element: <Login /> },
    ],
  },
]);

