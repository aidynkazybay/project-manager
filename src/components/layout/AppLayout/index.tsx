// libraries
import type { FC } from 'react';
import { Outlet } from 'react-router-dom';
// components
import Breadcrumbs from 'components/layout/AppLayout/Breadcrumbs';
import Header from 'components/layout/AppLayout/Header';

const AppLayout: FC = () => (
  <div className="wrapper">
    <Header />
    <main className="main">
      <div className="container">
        <Breadcrumbs />
        <Outlet />
      </div>
    </main>
  </div>
);

export default AppLayout;
