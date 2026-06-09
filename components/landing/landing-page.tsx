"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Croissant, Leaf, Sparkles, Workflow } from "lucide-react";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { LiveStatus } from "@/components/live-status";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Croissant,
    title: "Tägliche Backempfehlung",
    text: "Die KI berechnet für jedes Produkt die optimale Menge – verständlich für jede Schicht.",
  },
  {
    icon: Leaf,
    title: "Weniger Ausschuss",
    text: "Überproduktion erkennen, Reste reduzieren und gerettete Backwaren live verbuchen.",
  },
  {
    icon: BarChart3,
    title: "Analysen in Echtzeit",
    text: "Nachfrage, Genauigkeit und Marge je Produkt und Filiale – immer aktuell.",
  },
  {
    icon: Workflow,
    title: "Automatisierung",
    text: "Empfehlungen, Restverkauf und Benachrichtigungen laufen live im Hintergrund.",
  },
];

const stats = [
  { value: "−38 %", label: "weniger Ausschuss" },
  { value: "+12 %", label: "mehr Marge" },
  { value: "94 %", label: "Prognosegenauigkeit" },
];

export function LandingPage() {
  return (
    <div className="min-h-[100dvh]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">Anmelden</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/signup">Kostenlos testen</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-8 sm:pt-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-4 w-4" />
              KI-Prognose für Bäckereien
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Jeden Morgen die richtige Menge backen – <span className="text-primary">ganz ohne Rätselraten.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              GreenFox AI prognostiziert die Nachfrage in Echtzeit, senkt den Ausschuss und steigert die Marge.
              Das ganze System läuft in Echtzeit – alle Daten sind immer live und aktuell.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/dashboard">
                  Dashboard ansehen <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/signup">Konto erstellen</Link>
              </Button>
              <LiveStatus className="ml-1" showClock={false} />
            </div>
            <div className="mt-9 grid max-w-md grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Vorschau-Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <Card className="overflow-hidden p-0">
              <div className="flex items-center justify-between border-b border-border/60 bg-secondary/40 px-4 py-3">
                <Logo showWordmark={false} />
                <LiveStatus />
              </div>
              <div className="space-y-3 p-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { k: "Backmenge", v: "1.284" },
                    { k: "Ausschuss", v: "42 kg" },
                    { k: "Marge", v: "+11,8 %" },
                  ].map((m) => (
                    <div key={m.k} className="rounded-xl bg-secondary/50 p-3">
                      <p className="text-[11px] text-muted-foreground">{m.k}</p>
                      <p className="text-lg font-semibold">{m.v}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-border/60 p-3">
                  {[
                    { name: "Butter-Croissant", val: "320", w: "96%" },
                    { name: "Sauerteigbrot", val: "180", w: "92%" },
                    { name: "Laugenbrezel", val: "210", w: "93%" },
                  ].map((row) => (
                    <div key={row.name} className="flex items-center justify-between border-b border-border/50 py-2 last:border-0">
                      <span className="text-sm">{row.name}</span>
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-semibold">{row.val}</span>
                        <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                          {row.w}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">Alles für die tägliche Planung</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
          Übersichtlich genug fürs Tablet an der Theke, präzise genug für die Geschäftsführung.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="h-full p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{feature.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card className="flex flex-col items-center gap-4 bg-gradient-to-br from-emerald-600 to-teal-700 p-10 text-center text-white">
          <h2 className="text-2xl font-semibold sm:text-3xl">Bereit, den Ausschuss zu senken?</h2>
          <p className="max-w-xl text-emerald-50/85">
            Starte mit GreenFox AI und plane deine Produktion ab morgen früh datenbasiert – in Echtzeit.
          </p>
          <Button asChild size="lg" variant="dark">
            <Link href="/signup">
              Jetzt loslegen <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </Card>
      </section>

      <footer className="border-t border-border/60 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted-foreground sm:flex-row">
          <Logo />
          <p>© {new Date().getFullYear()} GreenFox AI · KI-Prognose für Bäckereien</p>
        </div>
      </footer>
    </div>
  );
}
