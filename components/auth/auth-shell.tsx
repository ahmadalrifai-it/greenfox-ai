import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Backmengen für jeden Tag – live berechnet",
  "Weniger Ausschuss, mehr Marge",
  "Alle Filialen in Echtzeit im Blick",
];

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-800 to-teal-900 text-white">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid min-h-[100dvh] max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-2">
        {/* Markenseite */}
        <div className="hidden flex-col justify-center lg:flex">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white">
              <Image src="/logo.png" alt="GreenFox AI Logo" width={44} height={44} className="h-full w-full object-contain p-1.5" />
            </span>
            <span className="text-xl font-semibold tracking-tight">
              GreenFox <span className="text-emerald-200">AI</span>
            </span>
          </Link>
          <h2 className="mt-10 max-w-md text-3xl font-semibold leading-tight">{title}</h2>
          <p className="mt-4 max-w-md text-emerald-50/80">{description}</p>
          <ul className="mt-8 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-emerald-50/90">
                <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Formularseite */}
        <div className="flex flex-col justify-center">
          <div className="mb-6 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white">
                <Image src="/logo.png" alt="GreenFox AI Logo" width={40} height={40} className="h-full w-full object-contain p-1.5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                GreenFox <span className="text-emerald-200">AI</span>
              </span>
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
