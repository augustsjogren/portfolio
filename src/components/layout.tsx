import Header from './header';
import { Outlet, ScrollRestoration } from 'react-router-dom';

const Layout = () => {
  return (
    <div className='site-layout'>
      <Header />
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </div>
  );
};

export default Layout;
