import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/catalogue/CatalogExplorer";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { CATEGORIES, getCatalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Outils",
  description: "Explorer tous les outils Peer to Peer par catégorie, durée et tri.",
};

export default async function OutilsPage({
  searchParams,
}: {
  searchParams: Promise<{ kw?: string }>;
}) {
  const catalog = getCatalog();
  const { kw } = await searchParams;

  return (
    <PageWrapper maxWidth="full">
      <div className="section-head">
        <span className="eyebrow">Catalogue</span>
        <h1 className="font-heading text-3xl tracking-tight md:text-4xl">Tous les outils</h1>
        <span className="sub">
          Filtre par type ou trouve un format adapté à ton temps.
        </span>
      </div>
      {/* `key` force le remontage (et le ré-amorçage du filtre) quand le mot clé change. */}
      <CatalogExplorer key={kw ?? "all"} entries={catalog} categories={CATEGORIES} initialKeyword={kw} />
    </PageWrapper>
  );
}
