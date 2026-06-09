import {
  Croissant,
  Leaf,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export type Accent = "emerald" | "amber" | "sky" | "rose";

export type MetricCardData = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  delta: number;
  deltaLabel: string;
  helper: string;
  icon: LucideIcon;
  accent: Accent;
};

/** Die vier wichtigsten Kennzahlen oben im Dashboard. */
export const aiPredictionCards: MetricCardData[] = [
  {
    label: "Heutige Backempfehlung",
    value: 1284,
    suffix: " Stück",
    delta: 6,
    deltaLabel: "vs. gestern",
    helper: "Gesamtmenge über alle Produkte",
    icon: Croissant,
    accent: "emerald",
  },
  {
    label: "Vermiedener Ausschuss",
    value: 42,
    suffix: " kg",
    delta: 18,
    deltaLabel: "vs. Vormonat",
    helper: "≈ 126 gerettete Backwaren",
    icon: Leaf,
    accent: "sky",
  },
  {
    label: "Mehrumsatz heute",
    value: 428,
    prefix: "",
    suffix: " €",
    delta: 11.8,
    deltaLabel: "Bruttomarge",
    helper: "Optimierter Backmix + Restverkauf",
    icon: TrendingUp,
    accent: "amber",
  },
  {
    label: "Prognosegenauigkeit",
    value: 94,
    suffix: " %",
    delta: 2.4,
    deltaLabel: "letzte 7 Tage",
    helper: "Live-Modell v4.2",
    icon: Sparkles,
    accent: "emerald",
  },
];

export type ProductionItem = {
  item: string;
  recommended: number;
  yesterday: number;
  confidence: number;
  note: string;
};

/** Konkrete Backmengen für heute – das Wichtigste für die Mitarbeiter. */
export const productionRecommendations: ProductionItem[] = [
  { item: "Butter-Croissant", recommended: 320, yesterday: 300, confidence: 96, note: "Wochenend-Andrang am Morgen" },
  { item: "Sauerteigbrot", recommended: 180, yesterday: 165, confidence: 92, note: "Viele Vorbestellungen von Stammkunden" },
  { item: "Roggenbrötchen", recommended: 240, yesterday: 255, confidence: 88, note: "Leicht rückläufig gegenüber gestern" },
  { item: "Schokobrötchen", recommended: 150, yesterday: 120, confidence: 90, note: "Aktion in den sozialen Medien" },
  { item: "Laugenbrezel", recommended: 210, yesterday: 205, confidence: 93, note: "Konstant hohe Nachfrage" },
  { item: "Apfeltasche", recommended: 95, yesterday: 110, confidence: 85, note: "Weniger Laufkundschaft bei Regen" },
];

/** Nachfrageverlauf über den Tag (für das Diagramm). */
export const demandData = [
  { time: "06 Uhr", croissants: 60, sauerteig: 30, broetchen: 80 },
  { time: "08 Uhr", croissants: 145, sauerteig: 70, broetchen: 160 },
  { time: "10 Uhr", croissants: 110, sauerteig: 55, broetchen: 120 },
  { time: "12 Uhr", croissants: 90, sauerteig: 95, broetchen: 140 },
  { time: "14 Uhr", croissants: 70, sauerteig: 60, broetchen: 90 },
  { time: "16 Uhr", croissants: 95, sauerteig: 40, broetchen: 70 },
  { time: "18 Uhr", croissants: 55, sauerteig: 25, broetchen: 45 },
];

/** Geretteter Anteil vs. verbleibender Ausschuss pro Tag. */
export const wasteData = [
  { day: "Mo", gerettet: 28, ausschuss: 9 },
  { day: "Di", gerettet: 31, ausschuss: 8 },
  { day: "Mi", gerettet: 35, ausschuss: 7 },
  { day: "Do", gerettet: 38, ausschuss: 6 },
  { day: "Fr", gerettet: 42, ausschuss: 5 },
  { day: "Sa", gerettet: 47, ausschuss: 5 },
  { day: "So", gerettet: 33, ausschuss: 6 },
];

export type LiveAlert = {
  time: string;
  title: string;
  detail: string;
  tone: Accent;
};

/** Live-Hinweise der KI – aktualisieren sich in Echtzeit. */
export const liveAlerts: LiveAlert[] = [
  { time: "gerade eben", title: "Croissants +20", detail: "Sonniger Morgen erhöht die Laufkundschaft.", tone: "emerald" },
  { time: "vor 4 Min.", title: "Schokobrötchen nachlegen", detail: "Social-Media-Aktion treibt die Nachfrage.", tone: "amber" },
  { time: "vor 12 Min.", title: "Apfeltaschen −15", detail: "Regen am Nachmittag erwartet.", tone: "sky" },
  { time: "vor 25 Min.", title: "Restverkauf aktivieren", detail: "Abendüberschuss live an Abnehmer gemeldet.", tone: "emerald" },
];

/** Heatmap der Nachfrage (Wochentage × Tageszeit). */
export const heatmap = [
  [70, 92, 60, 48, 55, 30],
  [65, 88, 58, 50, 52, 28],
  [68, 90, 62, 54, 58, 32],
  [72, 95, 66, 58, 60, 35],
  [80, 99, 70, 62, 64, 40],
  [88, 100, 78, 70, 68, 45],
  [60, 82, 64, 58, 50, 30],
];

export type Insight = {
  title: string;
  detail: string;
  tone: Accent;
};

export const insights: Insight[] = [
  { title: "Wochenende stark unterschätzt", detail: "Samstags 12 % mehr Croissants als geplant – Empfehlung angehoben.", tone: "emerald" },
  { title: "Regen senkt Laufkundschaft", detail: "Bei Regen bis zu 14 % weniger Apfeltaschen – Menge automatisch angepasst.", tone: "sky" },
  { title: "Aktionen wirken sofort", detail: "Social-Media-Posts erhöhen Schokobrötchen-Nachfrage innerhalb von 30 Min.", tone: "amber" },
];

export type ProductPerformance = {
  name: string;
  accuracy: number;
  waste: number;
  trend: number;
};

export const productPerformance: ProductPerformance[] = [
  { name: "Butter-Croissant", accuracy: 96, waste: 3.1, trend: 6 },
  { name: "Sauerteigbrot", accuracy: 92, waste: 4.4, trend: 9 },
  { name: "Roggenbrötchen", accuracy: 88, waste: 5.2, trend: -6 },
  { name: "Schokobrötchen", accuracy: 90, waste: 4.0, trend: 25 },
  { name: "Laugenbrezel", accuracy: 93, waste: 3.6, trend: 2 },
];
