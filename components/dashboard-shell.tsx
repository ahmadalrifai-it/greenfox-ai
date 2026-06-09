import { SiteNav } from "@/components/site-nav";
import { cn } from "@/lib/utils";

export function DashboardShell({
  eyebrow,
  title,
  description,
  children,
  /** fit = passt ohne Scrollen auf einen Bildschirm (z. B. iPad). */
  fit = false,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  fit?: boolean;
}) {
  return (
    <div className={cn("flex min-h-[100dvh] flex-col", fit && "md:h-[100dvh] md:overflow-hidden")}>
      <SiteNav />
      <main className={cn("flex-1", fit ? "p-3 sm:p-4 md:min-h-0 md:overflow-hidden" : "px-4 py-6 sm:px-6 sm:py-8")}>
        {!fit && (title || eyebrow) && (
          <header className="mx-auto mb-6 max-w-7xl">
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
            )}
            {title && <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>}
            {description && <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p>}
          </header>
        )}
        <div className={cn(!fit && "mx-auto max-w-7xl", fit && "flex flex-col md:h-full")}>{children}</div>
      </main>
    </div>
  );
}
