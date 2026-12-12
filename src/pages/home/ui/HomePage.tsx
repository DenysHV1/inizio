import { SearchForm } from '@/features/search';
import { Brand } from '@/shared/ui/brand';
import { siteBrand } from '@/shared/config/brand';
import { cn } from '@/shared/lib/classes';

export const HomePage = () => (
  <main
    className={cn(
      'flex min-h-svh flex-col items-center gap-8 px-6 pt-[clamp(120px,26vh,260px)] pb-16',
      'max-sm:gap-[30px] max-sm:px-5 max-sm:pt-[24vh] max-sm:pb-12',
    )}
  >
    <Brand {...siteBrand} size="large" />
    <div className="w-full max-w-[584px]">
      <SearchForm />
    </div>
  </main>
);
