export const resolveRoute = (pathname: string) => {
  if (pathname === '/') return 'home';
  if (pathname === '/search' || pathname === '/search/') return 'search';
  return 'not-found';
};
