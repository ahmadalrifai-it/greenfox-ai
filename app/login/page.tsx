import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  return (
    <AuthShell
      title="Willkommen zurück bei deiner Bäckerei-Prognose."
      description="Öffne den Backplan für heute, prüfe die Live-Signale und steuere die Produktion mit Sicherheit."
    >
      <Card className="glass-panel border-white/12 bg-white/10 text-white">
        <CardHeader>
          <CardTitle className="text-2xl">Anmelden</CardTitle>
          <CardDescription className="text-emerald-50/70">
            Zugang zu deiner GreenFox AI Steuerzentrale.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder="inhaber@hearthline-baeckerei.de"
              type="email"
              className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45"
            />
            <Input
              placeholder="Passwort"
              type="password"
              className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45"
            />
            <div className="flex items-center justify-between text-sm text-emerald-50/70">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-white/20 accent-emerald-400" />
                Angemeldet bleiben
              </label>
              <Link href="/forgot-password" className="hover:text-white">
                Passwort vergessen?
              </Link>
            </div>
            <Button asChild className="w-full" variant="dark">
              <Link href="/dashboard">
                Zum Dashboard <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button className="w-full border-white/15 bg-white/10 text-white hover:bg-white/16" variant="outline">
              <Mail className="h-4 w-4" />
              Mit Magic-Link anmelden
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-emerald-50/70">
            Neu bei GreenFox?{" "}
            <Link href="/signup" className="font-semibold text-white">
              Konto erstellen
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
