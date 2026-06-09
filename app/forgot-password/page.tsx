import Link from "next/link";
import { ArrowRight, KeyRound } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Zugang zurücksetzen, ohne den Morgen aufzuhalten."
      description="Sende einen sicheren Wiederherstellungs-Link und plane gleich weiter."
    >
      <Card className="glass-panel border-white/12 bg-white/10 text-white">
        <CardHeader>
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 text-emerald-950">
            <KeyRound className="h-5 w-5" />
          </span>
          <CardTitle className="pt-2 text-2xl">Passwort vergessen</CardTitle>
          <CardDescription className="text-emerald-50/70">
            Gib deine geschäftliche E-Mail ein und GreenFox AI sendet dir einen Link zum Zurücksetzen.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              placeholder="inhaber@hearthline-baeckerei.de"
              type="email"
              className="border-white/15 bg-white/10 text-white placeholder:text-emerald-50/45"
            />
            <Button asChild className="w-full" variant="dark">
              <Link href="/login">
                Link zum Zurücksetzen senden <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <p className="mt-6 text-center text-sm text-emerald-50/70">
            Wieder eingefallen?{" "}
            <Link href="/login" className="font-semibold text-white">
              Anmelden
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthShell>
  );
}
