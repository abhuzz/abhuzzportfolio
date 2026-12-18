/* eslint-disable react-refresh/only-export-components -- build-time server entry, never hot-reloaded */
// Server entry, used only at build time by scripts/prerender.mjs to turn each
// page into static HTML. The browser never loads this file.
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routes } from './app/routes';

export { PAGES } from './app/pages';
export { SITE_URL, canonicalUrl, renderHeadTags, PRERENDER_PATHS } from './app/seo';

const handler = createStaticHandler(routes);

export async function render(pathname: string): Promise<string> {
  const context = await handler.query(new Request(`https://abhaykorat.com${pathname}`));
  if (context instanceof Response) throw new Error(`Unexpected redirect while rendering ${pathname}`);
  const router = createStaticRouter(handler.dataRoutes, context);
  return renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />);
}
