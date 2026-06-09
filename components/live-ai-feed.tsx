"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell } from "lucide-react";
import { liveAlerts, type Accent } from "@/lib/data";
import { cn } from "@/lib/utils";

const toneMap: Record<Accent, string> = {
  emerald: "border-l-emerald-500",
  amber: "border-l-amber-500",
  sky: "border-l-sky-500",
  rose: "border-l-rose-500",
};

export function LiveAiFeed() {
  // Rotiert die Hinweise, damit der Feed sichtbar in Echtzeit „lebt".
  const [items, setItems] = React.useState(liveAlerts);

  React.useEffect(() => {
    const id = setInterval(() => {
      setItems((prev) => {
        const next = [...prev];
        const last = next.pop();
        if (last) next.unshift({ ...last, time: "gerade eben" });
        return next;
      });
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <AnimatePresence initial={false}>
        {items.map((alert) => (
          <motion.div
            key={alert.title}
            layout
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "flex items-start gap-3 rounded-xl border border-border/60 border-l-4 bg-secondary/40 px-3 py-2",
              toneMap[alert.tone]
            )}
          >
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold">{alert.title}</p>
                <span className="shrink-0 text-[11px] text-muted-foreground">{alert.time}</span>
              </div>
              <p className="text-xs text-muted-foreground">{alert.detail}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
