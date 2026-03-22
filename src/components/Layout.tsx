import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import Player from './Player';

const Layout = () => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-view">
        <Header />
        <main style={{ padding: '0 24px 100px 24px', flex: 1 }}>
          <Outlet />
        </main>
      </div>
      <Player />
    </div>
  );
};

export default Layout;
