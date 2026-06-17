"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import GameIcon from "@/components/GameIcon";
import type { CatalogEntry } from "@/data/catalog";
import { FOCUS_RING } from "@/lib/a11y";

function norm(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function PrivateCatalogSearch({
  entries,
}: {
  entries: CatalogEntry[];
}) {
  const [query, setQuery] = useState("");
  const normalizedQuery = norm(query.trim());

  // Pool de mots clés dédupliqués (clé normalisée → libellé d'origine), trié fr.
  const keywords = useMemo(() => {
    const seen = new Map<string, string>();
    for (const entry of entries) {
      for (const kw of entry.keywords ?? []) {
        const key = norm(kw);
        if (!seen.has(key)) seen.set(key, kw);
      }
    }
    return [...seen.values()].sort((a, b) => a.localeCompare(b, "fr"));
  }, [entries]);

  // La recherche suggère uniquement des mots clés (pas d'outils).
  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    return keywords.filter((kw) => norm(kw).includes(normalizedQuery)).slice(0, 6);
  }, [keywords, normalizedQuery]);

  return (
    <div className="private-search">
      <div className="search">
        <GameIcon name="search" size={18} className="shrink-0 text-accent" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Rechercher un mot clé..."
          aria-label="Rechercher un mot clé"
        />
      </div>

      {query.trim() !== "" && (
        <div className="private-search-results" aria-live="polite">
          {matches.length > 0 ? (
            matches.map((kw) => (
              <Link
                key={kw}
                href={`/outils?kw=${encodeURIComponent(kw)}`}
                className={`private-search-result ${FOCUS_RING}`}
              >
                <span>
                  <GameIcon name="tag" size={16} aria-hidden />
                  {kw}
                </span>
                <GameIcon name="arrow-right" size={14} aria-hidden />
              </Link>
            ))
          ) : (
            <p className="private-search-empty">Aucun mot clé trouvé.</p>
          )}
        </div>
      )}
    </div>
  );
}
