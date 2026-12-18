import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { routes } from './app/routes';
import './styles/index.css';

const router = createBrowserRouter(routes);
const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// Built pages arrive with their HTML already in place (see scripts/prerender.mjs):
// React attaches to it. In development the root is empty, so React draws it.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
