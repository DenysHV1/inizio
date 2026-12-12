import type { SearchResponse } from '@/entities/search';
import { Button } from '@/shared/ui/button';
import { downloadJson } from '@/shared/lib/json';

type ExportSearchProps = { data: SearchResponse };
export const ExportSearch = ({ data }: ExportSearchProps) => (
  <Button
    className="min-h-11 px-3 py-1.5 text-xs"
    variant="outline"
    onClick={() =>
      downloadJson(data, `google-organic-results-page-${data.page}.json`)
    }
  >
    JSON ↓
  </Button>
);
