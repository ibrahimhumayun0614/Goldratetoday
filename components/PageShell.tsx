import { Header } from "@/components/Header";
import { PriceTicker } from "@/components/PriceTicker";
import { PriceMeta } from "@/components/PriceMeta";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME } from "@/lib/constants";
import { pageUrl } from "@/lib/seo";
import type { GoldSnapshot } from "@/lib/types";

export function PageShell({
  data,
  path,
  title,
  description,
  heading,
  intro,
  children,
}: {
  data: GoldSnapshot;
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={data}
        name={title}
        url={pageUrl(path)}
        description={description}
      />
      <div className="sticky top-0 z-40">
        <PriceTicker data={data} />
        <Header />
      </div>
      <main id="main" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-gold">{SITE_NAME}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            {heading}
          </h1>
          <p className="mt-3 text-base leading-7 text-ink-muted sm:text-lg">
            {intro}
          </p>
          <PriceMeta data={data} />
        </header>

        {children}
      </main>
      <Footer data={data} />
    </>
  );
}
