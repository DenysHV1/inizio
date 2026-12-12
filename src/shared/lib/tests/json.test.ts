import { Blob as NodeBlob } from 'node:buffer';
import { expect, it, vi } from 'vitest';
import { downloadJson } from '../json';

it('downloads a JSON blob and cleans up the anchor and object URL', async () => {
  vi.useFakeTimers();
  const createObjectURL = vi.fn((blob: Blob) => {
    expect(blob.type).toBe('application/json');
    return 'blob:test-download';
  });
  const revokeObjectURL = vi.fn();
  const NativeURL = URL;
  vi.stubGlobal(
    'URL',
    class extends NativeURL {
      static createObjectURL = createObjectURL;
      static revokeObjectURL = revokeObjectURL;
    },
  );
  vi.stubGlobal('Blob', NodeBlob);
  let savedHref = '';
  let savedFilename = '';
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
    const anchor = document.querySelector('a[download]') as HTMLAnchorElement;
    savedHref = anchor.href;
    savedFilename = anchor.download;
  });
  const data = { page: 2, query: 'Praha čaj', results: [] };
  downloadJson(data, 'page-2.json');
  expect(savedHref).toBe('blob:test-download');
  expect(savedFilename).toBe('page-2.json');
  expect(document.querySelector('a[download]')).toBeNull();
  const blob = createObjectURL.mock.calls[0][0] as unknown as NodeBlob;
  expect(blob.type).toBe('application/json');
  expect(JSON.parse(await blob.text())).toEqual(data);
  expect(revokeObjectURL).not.toHaveBeenCalled();
  vi.runAllTimers();
  expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith('blob:test-download');
});
