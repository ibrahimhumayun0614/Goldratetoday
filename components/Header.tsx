import Link from "next/link";
import { PAGE_PATH, SITE_NAME } from "@/lib/constants";

export function Header() {
  return (
    <header className="border-b border-line/80 bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          href={PAGE_PATH}
          className="text-base font-semibold tracking-tight text-ink hover:text-gold sm:text-lg"
        >
          {SITE_NAME}
        </Link>
        <p className="hidden text-sm text-ink-muted sm:block">
          UAE gold rates · AED
        </p>
      </div>
    </header>
  );
}
