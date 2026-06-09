"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { DemandChart } from "@/components/charts";
import { LiveAiFeed } from "@/components/live-ai-feed";
import { LiveStatus } from "@/components/live-status";
import { MetricCard } from "@/components/metric-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { aiPredictionCards, productionRecommendations } from "@/lib/data";

export default function DashboardPage() {
  // Client-seitig setzen, damit Server- und Client-Datum nicht abweichen.
  const [heute, setHeute] = React.useState("");
  React.useEffect(() => {
    setHeute(
      new Date().toLocaleDateString("de-DE", { weekday: "long", day: "2-digit", month: "long" })
    );
  }, []);

  return (
    <DashboardShell fit>
      {/* Kompakte Kopfzeile */}
      <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="truncate text-xl font-semibold tracking-tight sm:text-2xl">Heutiger Backplan · Bäckerei Hearthline</h1>
          <p className="truncate text-sm text-muted-foreground">
            {heute ? `${heute} · ` : ""}das Wichtigste auf einen Blick
          </p>
        </div>
        <LiveStatus />
      </div>

      {/* Wichtigste Kennzahlen */}
      <div className="mb-3 grid shrink-0 grid-cols-2 gap-3 md:grid-cols-4">
        {aiPredictionCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <MetricCard {...card} />
          </motion.div>
        ))}
      </div>

      {/* Hauptbereich – füllt den restlichen Bildschirm */}
      <div className="grid min-h-0 flex-1 gap-3 md:grid-cols-[1.4fr_1fr]">
        {/* Backempfehlungen – das Wichtigste für die Mitarbeiter */}
        <Card className="flex min-h-0 flex-col p-0">
          <CardHeader className="flex-row items-center justify-between gap-3 border-b border-border/60 p-4">
            <div>
              <CardTitle className="text-base">Was heute gebacken wird</CardTitle>
              <p className="text-xs text-muted-foreground">Empfohlene Menge · Veränderung zu gestern · Sicherheit</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              KI live
            </span>
          </CardHeader>
          <CardContent className="min-h-0 flex-1 overflow-y-auto p-0">
            {productionRecommendations.map((item, index) => {
              const delta = item.recommended - item.yesterday;
              const positive = delta >= 0;
              return (
                <div
                  key={item.item}
                  className="flex items-center gap-3 border-b border-border/50 px-4 py-2.5 last:border-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{item.item}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.note}</p>
                  </div>
                  <div className="w-14 text-right">
                    <p className="text-xl font-semibold leading-none">{item.recommended}</p>
                    <p className="text-[11px] text-muted-foreground">Stück</p>
                  </div>
                  <div
                    className={`flex w-12 items-center justify-end gap-0.5 text-sm font-semibold ${
                      positive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {positive ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                    {positive ? "+" : ""}
                    {delta}
                  </div>
                  <div className="hidden w-24 sm:block">
                    <div className="mb-1 text-right text-[11px] text-muted-foreground">{item.confidence}%</div>
                    <Progress value={item.confidence} />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Rechte Spalte: Nachfrage + Live-Hinweise */}
        <div className="grid min-h-0 grid-rows-[1.1fr_1fr] gap-3">
          <Card className="flex min-h-0 flex-col p-0">
            <CardHeader className="p-4 pb-1">
              <CardTitle className="text-base">Nachfrage heute</CardTitle>
              <p className="text-xs text-muted-foreground">Croissants, Brötchen & Sauerteig pro Stunde</p>
            </CardHeader>
            <CardContent className="min-h-0 flex-1 p-2">
              <div className="h-full min-h-0">
                <DemandChart />
              </div>
            </CardContent>
          </Card>

          <Card className="flex min-h-0 flex-col p-0">
            <CardHeader className="flex-row items-center justify-between gap-2 p-4 pb-2">
              <CardTitle className="text-base">Live-Hinweise der KI</CardTitle>
              <LiveStatus showClock={false} />
            </CardHeader>
            <CardContent className="min-h-0 flex-1 overflow-y-auto p-3 pt-0">
              <LiveAiFeed />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
