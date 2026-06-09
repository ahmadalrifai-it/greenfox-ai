"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  CalendarDays,
  CloudSun,
  Gauge,
  MapPin,
  PartyPopper,
  Target,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { WasteChart } from "@/components/charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { heatmap, productPerformance, type Accent } from "@/lib/data";

const analyticsMetrics = [
  { label: "Prognosegenauigkeit", value: "94 %", detail: "+2,4 % ggü. Vorwoche", icon: Target },
  { label: "Vermiedener Ausschuss", value: "264 kg", detail: "letzte 7 Tage", icon: TrendingDown },
  { label: "Mehrumsatz", value: "2.980 €", detail: "letzte 7 Tage", icon: TrendingUp },
  { label: "Modellgüte", value: "v4.2", detail: "live aktualisiert", icon: Gauge },
];

const forecastDrivers: { label: string; weight: number; detail: string; icon: typeof CloudSun }[] = [
  { label: "Wetter", weight: 32, detail: "Sonnig, 21 °C – mehr Laufkundschaft", icon: CloudSun },
  { label: "Wochentag", weight: 28, detail: "Freitag – starker Morgen", icon: CalendarDays },
  { label: "Lokale Veranstaltungen", weight: 22, detail: "Wochenmarkt nebenan", icon: PartyPopper },
  { label: "Saison & Feiertage", weight: 18, detail: "Keine Feiertage in dieser Woche", icon: Calendar },
];

const daypartPlan = [
  { part: "Früh (06–09)", menge: 520, anteil: 41 },
  { part: "Vormittag (09–12)", menge: 360, anteil: 28 },
  { part: "Mittag (12–15)", menge: 250, anteil: 19 },
  { part: "Nachmittag (15–18)", menge: 154, anteil: 12 },
];

const timeSlots = ["06–08", "08–10", "10–12", "12–14", "14–16", "16–18"];
const weekDays = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

const locationBenchmarks = [
  { name: "Hearthline Mitte", area: "Mitte", accuracy: 95, waste: 3.2, revenue: "+312 €", status: "Top-Filiale" },
  { name: "Ofen & Eiche", area: "Neukölln", accuracy: 89, waste: 5.1, revenue: "+221 €", status: "Beobachten" },
  { name: "Korn & Krume", area: "Prenzlauer Berg", accuracy: 92, waste: 4.0, revenue: "+268 €", status: "Optimal" },
];

const statusTone: Record<string, Accent> = {
  "Top-Filiale": "emerald",
  Optimal: "sky",
  Beobachten: "amber",
};

const recommendationQueue = [
  { title: "Croissant-Menge samstags anheben", impact: "+18 Stück/Tag", tone: "emerald" as Accent },
  { title: "Apfeltaschen bei Regen reduzieren", impact: "−12 % Ausschuss", tone: "sky" as Accent },
  { title: "Schokobrötchen-Aktion verlängern", impact: "+9 % Umsatz", tone: "amber" as Accent },
];

const toneText: Record<Accent, string> = {
  emerald: "text-emerald-600 dark:text-emerald-300",
  amber: "text-amber-600 dark:text-amber-300",
  sky: "text-sky-600 dark:text-sky-300",
  rose: "text-rose-600 dark:text-rose-300",
};

function heatColor(value: number) {
  const opacity = Math.max(0.08, Math.min(1, value / 100));
  return `rgba(16, 185, 129, ${opacity})`;
}

export default function AnalyticsPage() {
  return (
    <DashboardShell
      eyebrow="Analysen"
      title="Was die Prognose antreibt"
      description="Genauigkeit, Nachfragemuster und Empfehlungen je Produkt und Filiale – live aktualisiert."
    >
      {/* Kennzahlen */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analyticsMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{metric.label}</p>
                <metric.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight">{metric.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{metric.detail}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Treiber + Tagesabschnitte */}
      <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Einflussfaktoren der Prognose</CardTitle>
            <CardDescription>Signale, die die heutige Produktionsprognose erklären.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {forecastDrivers.map((driver) => (
              <div key={driver.label} className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <driver.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{driver.label}</span>
                    <span className="text-muted-foreground">{driver.weight} %</span>
                  </div>
                  <Progress value={driver.weight} className="mt-1.5" />
                  <p className="mt-1 truncate text-xs text-muted-foreground">{driver.detail}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Verteilung über den Tag</CardTitle>
            <CardDescription>Empfohlene Backmenge je Tagesabschnitt.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-2xl border border-border/70">
              {daypartPlan.map((row) => (
                <div
                  key={row.part}
                  className="grid grid-cols-[1.4fr_0.6fr_1fr] items-center gap-3 border-b border-border/60 px-4 py-3 last:border-0"
                >
                  <span className="text-sm font-medium">{row.part}</span>
                  <span className="text-lg font-semibold">{row.menge}</span>
                  <div>
                    <div className="mb-1 text-right text-xs text-muted-foreground">{row.anteil} %</div>
                    <Progress value={row.anteil} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Heatmap + Ausschuss */}
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Nachfrage-Heatmap</CardTitle>
            <CardDescription>Wochentag × Tageszeit – je dunkler, desto höher die Nachfrage.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-[auto_repeat(6,1fr)] gap-1 text-center text-xs">
              <span />
              {timeSlots.map((slot) => (
                <span key={slot} className="text-muted-foreground">
                  {slot}
                </span>
              ))}
              {heatmap.map((row, rowIndex) => (
                <div key={weekDays[rowIndex]} className="contents">
                  <span className="flex items-center justify-end pr-1 font-medium text-muted-foreground">
                    {weekDays[rowIndex]}
                  </span>
                  {row.map((value, cellIndex) => (
                    <div
                      key={cellIndex}
                      className="flex aspect-square items-center justify-center rounded-md text-[11px] font-semibold text-emerald-950/70"
                      style={{ backgroundColor: heatColor(value) }}
                      title={`${weekDays[rowIndex]} ${timeSlots[cellIndex]}: ${value}`}
                    >
                      {value}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ausschuss-Entwicklung</CardTitle>
            <CardDescription>Gerettete Backwaren gegenüber verbleibendem Ausschuss.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <WasteChart />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Empfehlungen + Filialen + Produkte */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Empfehlungen</CardTitle>
            <CardDescription>Nächste Schritte mit erwarteter Wirkung.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recommendationQueue.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border/60 bg-secondary/40 p-3">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className={`mt-1 text-sm font-semibold ${toneText[item.tone]}`}>{item.impact}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <MapPin className="h-5 w-5 text-emerald-500" />
            <div>
              <CardTitle>Filialen im Vergleich</CardTitle>
              <CardDescription>Genauigkeit, Ausschuss und Umsatz je Standort.</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {locationBenchmarks.map((loc) => (
              <div key={loc.name} className="rounded-2xl border border-border/60 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{loc.name}</p>
                  <span className={`text-xs font-semibold ${toneText[statusTone[loc.status]]}`}>{loc.status}</span>
                </div>
                <p className="text-xs text-muted-foreground">{loc.area}</p>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>Genauigkeit {loc.accuracy} %</span>
                  <span>Ausschuss {loc.waste} %</span>
                  <span className="font-semibold text-emerald-600 dark:text-emerald-300">{loc.revenue}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Produkt-Leistung</CardTitle>
            <CardDescription>Genauigkeit und Ausschuss je Produkt.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {productPerformance.map((product) => (
              <div key={product.name} className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{product.name}</p>
                  <p className="text-xs text-muted-foreground">Ausschuss {product.waste} %</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{product.accuracy} %</p>
                  <p
                    className={`text-xs font-semibold ${
                      product.trend >= 0 ? "text-emerald-600 dark:text-emerald-300" : "text-rose-600 dark:text-rose-300"
                    }`}
                  >
                    {product.trend >= 0 ? "+" : ""}
                    {product.trend} %
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
