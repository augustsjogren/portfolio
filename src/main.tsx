import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './styles/global.css';
import { Suspense } from 'react';
import Layout from './components/layout';
import { type RoutePath, routes } from './routeMeta';
const NotFoundPage = React.lazy(() => import('./pages/404'));
const IndexPage = React.lazy(() => import('./pages/'));
const ContactPage = React.lazy(() => import('./pages/contact'));
const HowIWorkPage = React.lazy(() => import('./pages/how-i-work'));
const SeloriaPage = React.lazy(() => import('./pages/seloria'));
const SeloriaPrivacyPage = React.lazy(() => import('./pages/seloria/privacy'));
const SeloriaSupportPage = React.lazy(() => import('./pages/seloria/support'));
const ProjectsPage = React.lazy(() => import('./pages/projects'));

// Keyed by routeMeta so every route has static head metadata, and vice versa.
const pages: Record<RoutePath, React.ReactElement> = {
  '/': <IndexPage />,
  '/how-i-work': <HowIWorkPage />,
  '/projects': <ProjectsPage />,
  '/contact': <ContactPage />,
  '/seloria': <SeloriaPage />,
  '/seloria/privacy': <SeloriaPrivacyPage />,
  '/seloria/support': <SeloriaSupportPage />,
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      ...routes.map(({ path }) =>
        path === '/'
          ? { index: true, element: pages[path] }
          : { path, element: pages[path] }
      ),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

const domNode = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(domNode);

root.render(
  <React.StrictMode>
    <Suspense>
      <RouterProvider router={router} />
    </Suspense>
  </React.StrictMode>
);
