import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Accent } from "@/lib/data";

const accentMap: Record<Accent, string> = {
  emerald: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
  amber: "bg-amber-500/12 text-amber-600 dark:text-amber-300",
  sky: "bg-sky-500/12 text-sky-600 dark:text-sky-300",
  rose: "bg-rose-500/12 text-rose-600 dark:text-rose-300",
};

export function MetricCard({
  label,
  value,
  prefix,
  suffix,
  delta,
  deltaLabel,
  helper,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number;
  deltaLabel: string;
  helper: string;
  icon: LucideIcon;
  accent: Accent;
}) {
  const positive = delta >= 0;

  return (
    <Card className="flex h-full flex-col justify-between gap-2 p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <span className={cn("inline-flex h-9 w-9 items-center justify-center rounded-xl", accentMap[accent])}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
        <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
      </p>
      <div className="flex items-center gap-2 text-xs">
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold",
            positive
              ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300"
              : "bg-rose-500/12 text-rose-600 dark:text-rose-300"
          )}
        >
          {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
          {positive ? "+" : ""}
          {delta}%
        </span>
        <span className="truncate text-muted-foreground">{deltaLabel}</span>
      </div>
      <p className="truncate text-xs text-muted-foreground">{helper}</p>
    </Card>
  );
}
