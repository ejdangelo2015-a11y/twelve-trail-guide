import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Search, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/guide-shell";
import { CategoryGrid } from "@/components/category-grid";
import { SearchResults } from "@/components/search-results";
import { categories, searchProcedures, meta } from "@/lib/guide";
export const Route = createFileRoute("/categorias")({
  validateSearch: z.object({ categoria: z.string().optional() }),
  head: () =>
    meta(
      "Categorías de trámites",
      "Ocho categorías oficiales y doce fichas de consulta del Registro Civil, con trazabilidad y derivación.",
    ),
  component: Categories,
});
function Categories() {
  const { categoria } = Route.useSearch();
  const [query, setQuery] = useState("");
  const category = categories.find((c) => c.id === categoria);
  const results = searchProcedures(query, category?.id);
  return (
    <div className="page-width content-page">
      {category && (
        <div className="breadcrumbs">
          <Link to="/categorias" search={{}}>
            Categorías
          </Link>
          <ChevronRight size={13} />
          <span>{category.short}</span>
        </div>
      )}
      <PageHeading
        eyebrow="DIRECTORIO DE TRÁMITES"
        title={category?.name ?? "Categorías de trámites"}
        description={
          category?.description ??
          "Consultá las ocho categorías priorizadas de la delegación. Cada ficha reúne orientación, fuentes y criterios de derivación."
        }
      />
      <div className="search-box">
        <Search size={21} />
        <input
          aria-label="Buscar en categorías"
          placeholder={category ? "Buscar en esta categoría…" : "Buscar entre todos los trámites…"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Limpiar búsqueda"
            onClick={() => setQuery("")}
          >
            <X />
          </Button>
        )}
      </div>
      {!category && !query && (
        <div className="mt-7">
          <CategoryGrid />
        </div>
      )}
      <div className="results-header">
        <h2>{category ? "Fichas de la categoría" : query ? "Resultados" : "Todas las fichas"}</h2>
        <span>{results.length} fichas</span>
      </div>
      <SearchResults results={results} />
    </div>
  );
}
