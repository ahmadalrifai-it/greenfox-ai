"use client";

import * as React from "react";
import { animate } from "framer-motion";

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const places = decimals ?? (Number.isInteger(value) ? 0 : 1);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate(latest) {
        node.textContent =
          prefix + latest.toLocaleString("de-DE", { minimumFractionDigits: places, maximumFractionDigits: places }) + suffix;
      },
    });
    return () => controls.stop();
  }, [value, prefix, suffix, places]);

  return (
    <span ref={ref}>
      {prefix}
      {value.toLocaleString("de-DE", { minimumFractionDigits: places, maximumFractionDigits: places })}
      {suffix}
    </span>
  );
}
