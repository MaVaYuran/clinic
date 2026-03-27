import { createBrowserRouter } from 'react-router';
import { Home, Login, Table } from '../pages';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/appeals',
    element: <Table />,
  },
]);
