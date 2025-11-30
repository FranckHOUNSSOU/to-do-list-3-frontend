import { FC, ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Container } from 'react-bootstrap';

import Sidebar from './Sidebar';
import Header from './Header';

interface SidebarLayoutProps {
  children?: ReactNode;
}

const SidebarLayout: FC<SidebarLayoutProps> = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 position-relative" style={{ paddingTop: '64px', paddingLeft: '280px' }}>
          <div className="page-title-wrapper" style={{ 
            background: '#f8f9fa', 
            marginBottom: '2rem', 
            boxShadow: '0px 2px 4px -3px rgba(0, 0, 0, 0.1), 0px 5px 12px -4px rgba(0, 0, 0, 0.05)' 
          }}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default SidebarLayout;
