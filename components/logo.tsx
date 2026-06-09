import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  showWordmark = true,
}: {
  className?: string;
  href?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white shadow-soft ring-1 ring-border/60">
        <Image
          src="/logo.png"
          alt="GreenFox AI Logo"
          width={36}
          height={36}
          className="h-full w-full object-contain p-1"
          priority
        />
      </span>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight">
          GreenFox <span className="text-primary">AI</span>
        </span>
      )}
    </Link>
  );
}
