export const serializeJson = (value: unknown): string => {
  return JSON.stringify(value, null, 2);
};
export const downloadJson = (
  value: unknown,
  filename = 'google-organic-results.json',
) => {
  const blob = new Blob([serializeJson(value)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
};
