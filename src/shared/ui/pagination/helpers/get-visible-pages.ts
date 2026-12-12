export const getVisiblePages = (page: number, pages: number[]) =>
  pages.filter((number) => Math.abs(number - page) <= 2 || number === 1);
