import { HomePage } from '@/pages/home';
import { NotFoundPage } from '@/pages/not-found';
import { SearchPage } from '@/pages/search';
import { resolveRoute } from './model/route';

export const App = () => {
  const route = resolveRoute(window.location.pathname);
  if (route === 'home') return <HomePage />;
  if (route === 'search') return <SearchPage />;
  return <NotFoundPage />;
};
