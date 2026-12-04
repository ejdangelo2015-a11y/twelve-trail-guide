import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Search,
  X,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  LockKeyhole,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccessControl } from "@/components/guide-shell";
import { CategoryGrid } from "@/components/category-grid";
import { SearchResults } from "@/components/search-results";
import { meta, searchProcedures } from "@/lib/guide";
export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Inicio",
      "Guía interna de trámites del Registro Civil de Río Colorado. Consulta por categoría, fuentes oficiales y criterios de derivación.",
    ),
  component: Index,
});
function Index() {
  const [query, setQuery] = useState("");
  const results = searchProcedures(query);
  return (
    <>
      <section className="home-intro">
        <div className="page-width">
          <div className="intro-topline">
            <span className="eyebrow">
              <span className="status-dot" /> INFORMACIÓN OFICIAL · CONSULTA INTERNA
            </span>
            <span className="internal-badge">
              <LockKeyhole size={11} /> Uso exclusivo del personal
            </span>
          </div>
          <h1>Guía Digital de Trámites</h1>
          <p className="subtitle">Delegación Río Colorado · Provincia de Río Negro</p>
          <p className="intro-description">
            Información organizada para acompañar la atención diaria.
            <br />
            Consultá requisitos, fuentes oficiales y criterios de derivación en un solo lugar.
          </p>
          <div className="search-box">
            <Search size={22} />
            <input
              aria-label="Buscar trámite"
              placeholder="¿Qué trámite necesitás consultar?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query ? (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Limpiar búsqueda"
                onClick={() => setQuery("")}
              >
                <X />
              </Button>
            ) : (
              <span className="search-label">Buscar por palabra clave</span>
            )}
          </div>
          <div className="search-suggestions">
            <span>Consultas frecuentes:</span>
            {["Inscripción de nacimiento", "Rectificar partida", "Pasaporte"].map((s) => (
              <Button key={s} variant="outline" size="sm" onClick={() => setQuery(s)}>
                {s}
              </Button>
            ))}
          </div>
          <AccessControl />
        </div>
      </section>
      <section className="page-width home-content">
        <div className="section-title">
          <div>
            <h2>{query ? "Resultados de búsqueda" : "Explorá las categorías"}</h2>
            <p>
              {query
                ? `${results.length} fichas encontradas para “${query}”`
                : "8 categorías priorizadas para la consulta del personal."}
            </p>
          </div>
          <Link to="/categorias">
            Ver todos los trámites <ArrowRight size={14} />
          </Link>
        </div>
        {query ? <SearchResults results={results} /> : <CategoryGrid />}
        <div className="bottom-panels">
          <div className="source-summary">
            <ShieldCheck size={23} />
            <div>
              <h3>Información con respaldo documental</h3>
              <p>
                Cada ficha identifica su fuente, estado de revisión y criterio de derivación.
                Verificá siempre la vigencia antes de orientar.
              </p>
              <Link to="/fuentes">
                Fuentes y control de actualización <ExternalLink size={12} />
              </Link>
            </div>
          </div>
          <div className="help-summary">
            <h3>¿El caso no está en la guía?</h3>
            <p>No supongas requisitos. Consultá por los canales oficiales.</p>
            <Link to="/consultas">
              Ir a consultas y derivación <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
