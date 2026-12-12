import { siteBrand } from '@/shared/config/brand';
import { Brand } from '@/shared/ui/brand';
import { cn } from '@/shared/lib/classes';

export const NotFoundPage = () => (
  <main className="flex min-h-svh flex-col items-center justify-center gap-12 px-6 py-12 text-center">
    <Brand {...siteBrand} size="medium" />
    <div className="flex flex-col items-center">
      <p className="text-[clamp(72px,16vw,112px)] leading-none font-bold tracking-[-.06em] text-brand-muted">
        404
      </p>
      <h1 className="mt-4 mb-7 text-2xl font-normal">Page not found</h1>
      <a
        className={cn(
          'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md bg-brand px-6 py-3 text-sm text-white no-underline hover:bg-[#1b382b]',
          'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-muted',
        )}
        href="/"
      >
        Back to home
      </a>
    </div>
  </main>
);
