import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Full brand logo (SN mark + S.N. SAFETY wordmark). `tone="light"` is for dark backgrounds. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className={cn("group flex items-center", className)}>
      {tone === "dark" ? (
        <Image
          src="/brand/logo.png"
          alt={site.name}
          width={1620}
          height={332}
          priority
          className="h-10 w-auto transition duration-300 group-hover:scale-[1.02] sm:h-12"
        />
      ) : (
        <Image
          src="/brand/logo-light.png"
          alt={site.name}
          width={1000}
          height={234}
          priority
          className="h-10 w-auto transition duration-300 group-hover:scale-[1.02] sm:h-12"
        />
      )}
    </Link>
  );
}
