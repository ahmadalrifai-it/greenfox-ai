"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock3,
  CreditCard,
  Lock,
  PackagePlus,
  Radio,
  Settings2,
  ShoppingBag,
  Smartphone,
  TimerReset,
  Zap,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard-shell";
import { LiveStatus } from "@/components/live-status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const flags = ["Autopilot an", "Manuelle Freigabe ab 10 €", "Veröffentlichung 17:30–19:00 Uhr", "Too Good To Go verbunden"];

const automationMetrics = [
  { label: "Auto-Listing-Kandidaten", value: "11", detail: "6 benötigen Freigabe", icon: ShoppingBag },
  { label: "Erwarteter Restverkauf", value: "187 €", detail: "+42 € ggü. Schnitt", icon: CreditCard },
  { label: "Abhol-Kapazität", value: "64 %", detail: "gesundes Zeitfenster", icon: TimerReset },
  { label: "Anbindung", value: "Live", detail: "in Echtzeit verbunden", icon: Radio },
];

const workflow = [
  { title: "16:00 Uhr · Überschuss-Prüfung", detail: "Die KI vergleicht laufend echte Verkäufe mit Restbestand und Haltbarkeit.", icon: Clock3 },
  { title: "Smarte Pakete", detail: "Pakete werden so bepreist, dass die Marge geschützt und der Abverkauf erhöht wird.", icon: PackagePlus },
  { title: "Freigabe der Listings", detail: "Inhaber geben manuell frei oder lassen Regeln live veröffentlichen.", icon: Smartphone },
  { title: "Abend-Bericht", detail: "Umsatz, gerettete Kilogramm und Abholquote fließen live in die Analysen.", icon: CheckCircle2 },
];

const approvalQueue = [
  { bundle: "Abend-Gebäck-Rettung", trigger: "Croissants über 18 nach 16:45 Uhr", price: "6,99 €", margin: "44 %", confidence: 92 },
  { bundle: "Sauerteig-Überraschung", trigger: "8 Brote übrig nach 17:10 Uhr", price: "5,49 €", margin: "39 %", confidence: 88 },
  { bundle: "Café-Frühstücksbox", trigger: "Brötchen & Croissants älter als 10 Std.", price: "8,99 €", margin: "51 %", confidence: 94 },
  { bundle: "Marktschluss-Retter", trigger: "Baguettes übrig nach Marktende", price: "4,99 €", margin: "36 %", confidence: 85 },
];

const liveSteps = [
  { label: "Kassendaten (live)", time: "15:58 Uhr", status: "Aktiv", icon: Radio },
  { label: "KI-Überschuss-Prognose", time: "16:00 Uhr", status: "Live", icon: Zap },
  { label: "Too Good To Go Entwurf", time: "16:08 Uhr", status: "In Vorbereitung", icon: Smartphone },
  { label: "Freigabefenster Inhaber", time: "16:30 Uhr", status: "Wartet", icon: Lock },
  { label: "Listings veröffentlichen", time: "17:30 Uhr", status: "Geplant", icon: CalendarClock },
];

const automationRules = [
  { name: "Gebäck-Überschuss", condition: "18+ Teilchen um 16:45 Uhr", action: "5 gemischte Tüten anlegen", guardrail: "min. 44 % Marge", status: "Aktiv" },
  { name: "Brot-Rettung", condition: "8+ Brote um 17:10 Uhr", action: "Sauerteig-Tüten anlegen", guardrail: "4 für Laufkundschaft halten", status: "Aktiv" },
  { name: "Sicherheits-Halt", condition: "Abhol-Sicherheit unter 86 %", action: "Freigabe durch Inhaber", guardrail: "keine Auto-Veröffentlichung", status: "Aktiv" },
  { name: "Wetter-Anpassung", condition: "Regen nach 18:00 Uhr", action: "Abhol-Prognose senken", guardrail: "Listings −20 %", status: "Test" },
];

const recoveryHistory = [
  { day: "Mo", bags: 9, revenue: "132 €", saved: "18 kg", pickup: 96 },
  { day: "Di", bags: 11, revenue: "158 €", saved: "22 kg", pickup: 91 },
  { day: "Mi", bags: 8, revenue: "119 €", saved: "16 kg", pickup: 94 },
  { day: "Do", bags: 13, revenue: "184 €", saved: "27 kg", pickup: 89 },
  { day: "Fr", bags: 15, revenue: "211 €", saved: "31 kg", pickup: 93 },
];

const statusTone: Record<string, string> = {
  Aktiv: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
  Live: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
  "In Vorbereitung": "bg-sky-500/12 text-sky-600 dark:text-sky-300",
  Wartet: "bg-amber-500/12 text-amber-600 dark:text-amber-300",
  Geplant: "bg-secondary text-muted-foreground",
  Test: "bg-amber-500/12 text-amber-600 dark:text-amber-300",
};

export default function AutomationPage() {
  return (
    <DashboardShell
      eyebrow="Automatisierung"
      title="Abend-Überschuss in einen geregelten Restverkauf verwandeln"
      description="GreenFox AI beobachtet die Nachfrage am späten Tag live und bereitet Too-Good-To-Go-Listings vor, bevor Backwaren zu Ausschuss werden."
    >
      {/* Status-Leiste (durchgehend live, alles in Echtzeit) */}
      <Card className="mb-4 overflow-hidden border-emerald-400/30 bg-emerald-500/10">
        <CardContent className="grid gap-4 p-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {flags.map((item) => (
              <Badge key={item} className="px-3 py-1.5">
                {item}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <LiveStatus />
            <Button variant="outline" size="sm">
              <Settings2 className="h-4 w-4" />
              Einstellungen
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Kennzahlen */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {automationMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight">{metric.value}</p>
                  </div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                    <metric.icon className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">{metric.detail}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Autopilot + Live-Ablauf */}
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="overflow-hidden border-emerald-400/40 bg-emerald-500/10">
          <CardHeader>
            <div className="flex items-center justify-between gap-4">
              <div>
                <Badge>Automatisierung live</Badge>
                <CardTitle className="mt-3 text-2xl">Autopilot für Abend-Überschuss</CardTitle>
                <CardDescription>
                  Vorschau der Anbindung für Überschuss-Erkennung, Paketpreise und Listing-Vorbereitung.
                </CardDescription>
              </div>
              <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-500 text-emerald-950 shadow-soft">
                <Zap className="h-7 w-7" />
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                <p className="text-sm text-muted-foreground">Erwarteter Überschuss</p>
                <p className="mt-2 text-3xl font-semibold">23 Stück</p>
                <Progress value={46} className="mt-4" />
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                <p className="text-sm text-muted-foreground">Restverkauf-Umsatz</p>
                <p className="mt-2 text-3xl font-semibold">187 €</p>
                <Progress value={71} className="mt-4" />
              </div>
              <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
                <p className="text-sm text-muted-foreground">Abhol-Sicherheit</p>
                <p className="mt-2 text-3xl font-semibold">92 %</p>
                <Progress value={92} className="mt-4" />
              </div>
            </div>

            <div className="mt-5 rounded-3xl border border-border/70 bg-background/70 p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <p className="font-semibold">Vorgeschlagene Regel</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Wenn Croissants nach 16:45 Uhr über 18 liegen, 5 gemischte Gebäck-Tüten mit 55 % Rabatt veröffentlichen.
                  </p>
                </div>
                <Button asChild>
                  <Link href="/dashboard">
                    Im Dashboard prüfen <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Live-Ablauf</CardTitle>
            <CardDescription>Datenfluss in Echtzeit – immer aktuell, vollautomatisch.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {liveSteps.map((step) => (
              <div key={step.label} className="flex items-center gap-3 rounded-2xl border border-border/60 px-3 py-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-foreground">
                  <step.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{step.label}</p>
                  <p className="text-xs text-muted-foreground">{step.time}</p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusTone[step.status]}`}>
                  {step.status}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Freigabe-Warteschlange */}
      <div className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Freigabe-Warteschlange</CardTitle>
            <CardDescription>Vorgeschlagene Pakete, die auf deine Freigabe warten.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-2xl border border-border/70">
              <div className="hidden grid-cols-[1.4fr_1.6fr_0.7fr_0.7fr_0.9fr] bg-secondary/80 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground sm:grid">
                <span>Paket</span>
                <span>Auslöser</span>
                <span>Preis</span>
                <span>Marge</span>
                <span>Sicherheit</span>
              </div>
              {approvalQueue.map((item) => (
                <div
                  key={item.bundle}
                  className="grid grid-cols-2 items-center gap-2 border-t border-border/60 px-4 py-3 sm:grid-cols-[1.4fr_1.6fr_0.7fr_0.7fr_0.9fr]"
                >
                  <span className="font-semibold">{item.bundle}</span>
                  <span className="text-sm text-muted-foreground">{item.trigger}</span>
                  <span className="text-sm font-semibold">{item.price}</span>
                  <span className="text-sm">{item.margin}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={item.confidence} className="hidden sm:block" />
                    <span className="text-sm font-semibold">{item.confidence}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ablauf + Regeln + Verlauf */}
      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>So funktioniert der Autopilot</CardTitle>
            <CardDescription>Vier Schritte – vollständig in Echtzeit.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {workflow.map((step, index) => (
              <div key={step.title} className="flex gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.detail}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Regeln</CardTitle>
            <CardDescription>Aktive und getestete Automatisierungsregeln.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {automationRules.map((rule) => (
              <div key={rule.name} className="rounded-2xl border border-border/60 p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{rule.name}</p>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusTone[rule.status]}`}>
                    {rule.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">Wenn: {rule.condition}</p>
                <p className="text-xs text-muted-foreground">Dann: {rule.action}</p>
                <p className="text-xs text-muted-foreground">Schutz: {rule.guardrail}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Restverkauf-Verlauf</CardTitle>
            <CardDescription>Tüten, Umsatz und gerettete Menge je Tag.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {recoveryHistory.map((day) => (
              <div key={day.day} className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 px-3 py-2.5">
                <span className="w-8 text-sm font-semibold">{day.day}</span>
                <span className="text-sm text-muted-foreground">{day.bags} Tüten</span>
                <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">{day.revenue}</span>
                <span className="text-sm text-muted-foreground">{day.saved}</span>
                <span className="text-sm">{day.pickup} %</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
