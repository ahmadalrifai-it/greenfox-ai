"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Zeigt an, dass das System in Echtzeit läuft (alles live, immer aktuell).
 * Die Uhrzeit aktualisiert sich live im Sekundentakt.
 */
export function LiveStatus({ className, showClock = true }: { className?: string; showClock?: boolean }) {
  const [now, setNow] = React.useState<Date | null>(null);

  React.useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300",
        className
      )}
    >
      <span className="live-dot inline-block h-2 w-2 rounded-full bg-emerald-500" />
      Live
      {showClock && now && (
        <span className="tabular-nums font-medium text-emerald-700/80 dark:text-emerald-200/80">
          {now.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
        </span>
      )}
    </span>
  );
}
