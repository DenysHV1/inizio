import type { SearchResult } from '../model/types';
import { getHostname } from '@/shared/lib/url';
import { cn } from '@/shared/lib/classes';

type ResultCardProps = { result: SearchResult };
export const ResultCard = ({ result }: ResultCardProps) => (
  <li className="mb-[30px] wrap-anywhere">
    <article>
      <p className="mb-1.5 text-[13px] text-[#3c4043]">
        {getHostname(result.url)}
      </p>
      <h2 className="mb-1.5 text-xl leading-[1.35] font-normal">
        <a
          href={result.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'cursor-pointer text-[#1a0dab] no-underline visited:text-[#681da8] hover:underline',
            'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-muted',
          )}
        >
          {result.title}
        </a>
      </h2>
      {result.snippet && (
        <p className="text-sm leading-[1.6] text-[#4d5156]">{result.snippet}</p>
      )}
    </article>
  </li>
);
