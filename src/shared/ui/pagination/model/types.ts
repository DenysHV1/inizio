export type PaginationProps = {
  page: number;
  pages: number[];
  hasNext: boolean;
  getHref: (page: number) => string;
};
