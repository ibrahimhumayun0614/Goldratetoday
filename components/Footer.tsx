import Link from "next/link";
import { PAGE_PATH, SITE_NAME } from "@/lib/constants";
import type { GoldSnapshot } from "@/lib/types";

export function Footer({ data }: { data: GoldSnapshot }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-line bg-surface-muted/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Link
            href={PAGE_PATH}
            className="font-semibold text-ink hover:text-gold"
          >
            {SITE_NAME}
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-ink-muted">
            Simple, fast UAE gold rate information for Dubai and the Emirates.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-ink">Data source</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Prices attributed to{" "}
            <a
              href={data.sourceUrl}
              className="font-medium text-ink underline-offset-2 hover:text-gold hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {data.source}
            </a>
            . Provider: {data.provider}.
          </p>
          <h2 className="mt-4 text-sm font-semibold text-ink">Methodology</h2>
          <p className="mt-2 text-sm leading-6 text-ink-muted">
            USD per troy ounce × {data.usdAedRate} ÷ 31.1034768 = 24K AED/gram.
            Lower karats scale by 22/24, 21/24, 18/24 and 14/24. 1 tola = 11.6638038 g.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">Disclaimer</h2>
          <p className="mt-2 text-sm leading-6 text-ink-muted">
            Gold prices displayed on this website are indicative and provided
            for informational purposes only. Actual jewellery retail prices may
            vary depending on making charges, taxes and retailer pricing.
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-ink-muted sm:px-6">
          © {year} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
