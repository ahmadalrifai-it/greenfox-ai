import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function SignupPage() {
  return (
    <AuthShell
      title="Plane deine Produktion schon vor dem ersten Backgang."
      description="Lege einen Beispiel-Arbeitsbereich für deine Bäckerei an und sieh, was GreenFox AI empfehlen würde."
    >
      <Card className="glass-panel border-white/12 bg-white/10 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Kostenlos testen</CardTitle>
          <CardDescription className="text-emerald-50/70">
            In diesem Prototyp ist kein Backend angebunden – der Ablauf fühlt sich aber echt an.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input placeholder="Vorname" className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45" />
            <Input placeholder="Nachname" className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45" />
          </div>
          <div className="mt-4 space-y-4">
            <Input placeholder="Name der Bäckerei" className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45" />
            <Input placeholder="Geschäftliche E-Mail" type="email" className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45" />
            <Input placeholder="Passwort" type="password" className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45" />
            <div className="rounded-2xl border border-white/12 bg-white/8 p-4">
              <div className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-300" />
                <p className="text-sm leading-6 text-emerald-50/75">
                  Die Testversion enthält tägliche Backempfehlungen, Live-Hinweise, Analysen und eine Vorschau der Restverkauf-Automatisierung.
                </p>
              </div>
            </div>
            <Button asChild className="w-full" variant="dark">
              <Link href="/dashboard">
                Arbeitsbereich erstellen <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-emerald-50/70">
            Schon ein Konto?{" "}
            <Link href="/login" className="font-semibold text-white">
              Anmelden
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
