export const getMonogram = (name: string): string => {
  const capitals = name.match(/\p{Lu}/gu)?.join('');
  return (capitals && capitals.length > 1 ? capitals : name.trim())
    .slice(0, 2)
    .toLocaleUpperCase();
};
