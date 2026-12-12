export const isQueryValid = (query: string) => {
  const length = query.trim().length;
  return length > 0 && length <= 200;
};
