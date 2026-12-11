import type { GoldSnapshot } from "@/lib/types";
import { TOLA_GRAMS } from "@/lib/constants";
import { formatAed } from "@/lib/format";
import { safeJsonLd } from "@/lib/security";

export interface FaqItem {
  q: string;
  a: string;
}

function faqItems(data: GoldSnapshot): FaqItem[] {
  const p22 = data.prices.find((p) => p.purity === 22);
  const p24 = data.prices.find((p) => p.purity === 24);
  const p14 = data.prices.find((p) => p.purity === 14);
  const available = data.prices.length > 0;

  const todaySummary = available
    ? `As of the latest update, indicative UAE gold rates are ${data.prices
        .map((p) => `${p.purity}K ${formatAed(p.perGram)}/g`)
        .join(", ")}.`
    : "Live gold prices are temporarily unavailable. Please check back shortly.";

  return [
    {
      q: "What is the gold rate today in UAE?",
      a: `${todaySummary} These are indicative international rates converted to AED per gram for Dubai and the wider UAE — not jewellery retail tickets.`,
    },
    {
      q: "What is the gold rate today in Dubai?",
      a: available
        ? `Dubai shoppers typically track the same UAE indicative spot conversion shown above. Current 24K is ${p24 ? formatAed(p24.perGram) : "—"} per gram and 22K is ${p22 ? formatAed(p22.perGram) : "—"} per gram before making charges and VAT.`
        : "Dubai gold rates will appear here once a fresh price is retrieved.",
    },
    {
      q: "What is the price of 1 gram of 22K gold?",
      a: p22
        ? `1 gram of indicative 22K gold is ${formatAed(p22.perGram)} based on the latest conversion.`
        : "The 22K per-gram price is temporarily unavailable.",
    },
    {
      q: "What is the 14K gold rate in Dubai today?",
      a: p14
        ? `1 gram of indicative 14K gold is ${formatAed(p14.perGram)} today. 14K is 58.5% gold, so it costs less per gram than 18K, 21K or 22K.`
        : "The 14K per-gram price is temporarily unavailable.",
    },
    {
      q: "What is the difference between 24K and 22K gold?",
      a: "24K is fine gold (about 99.9% purity). 22K is about 91.7% gold alloyed with other metals for durability, so its per-gram rate is lower: 22K ≈ 24K × 22 ÷ 24.",
    },
    {
      q: "How many grams are in one tola of gold?",
      a: `One tola equals ${TOLA_GRAMS} grams. Multiply today's per-gram rate by ${TOLA_GRAMS} to estimate 1 tola in AED.`,
    },
    {
      q: "How frequently are gold prices updated?",
      a: "Prices are refreshed on the server about every five minutes and shared across visitors through a central cache. A Live badge appears only when the source timestamp is recent.",
    },
    {
      q: "Why do jewellery shop gold prices differ?",
      a: "Retail quotes include making charges, design premiums, taxes and the retailer's buy/sell spread. Spot-based indicative rates measure metal value only, so jewellery invoices are usually higher.",
    },
    {
      q: "What should I check when buying gold in Dubai?",
      a: "Check today's rate for the karat, confirm the hallmark and weight, ask for the making charge to be listed separately, and compare a few shops. Keep the tax invoice; eligible tourists can reclaim VAT on jewellery when leaving the UAE.",
    },
    {
      q: "What are the gold purity standards in the UAE?",
      a: "UAE gold is hallmarked by fineness: 999 for 24K, 916 for 22K, 875 for 21K, 750 for 18K and 585 for 14K. Buy only stamped pieces, and ask for testing if a mark is missing or unclear.",
    },
    {
      q: "Is it a good idea to invest in gold in Dubai?",
      a: "Investors usually prefer 24K bars and coins because they carry lower premiums than jewellery and can be zero-rated for VAT at 99% purity or higher. Gold prices can fall as well as rise, so this page is information only, not investment advice.",
    },
  ];
}

export function FaqSection({
  items,
  subtitle,
}: {
  items: FaqItem[];
  subtitle: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section className="mt-12" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <h2
        id="faq-heading"
        className="text-xl font-semibold tracking-tight text-ink sm:text-2xl"
      >
        Frequently asked questions
      </h2>
      <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>

      <div className="mt-5 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface-card shadow-soft">
        {items.map((item) => (
          <details key={item.q} className="group px-4 sm:px-5">
            <summary className="cursor-pointer list-none py-4 font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-4">
                {item.q}
                <span className="text-gold transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="pb-4 text-sm leading-6 text-ink-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Faq({ data }: { data: GoldSnapshot }) {
  return (
    <FaqSection
      items={faqItems(data)}
      subtitle="Quick answers about gold rate today in UAE and Dubai."
    />
  );
}
