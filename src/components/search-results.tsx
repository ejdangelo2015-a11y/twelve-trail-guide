import { Link } from "@tanstack/react-router";
import { ArrowRight, SearchX, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, type Procedure } from "@/lib/guide";
export function SearchResults({ results }: { results: Procedure[] }) {
  if (!results.length)
    return (
      <div className="empty-results">
        <SearchX size={32} />
        <h2>Caso no cubierto en la guía</h2>
        <p>
          No encontramos una ficha para esta consulta. La guía no inventa respuestas legales:
          corresponde consultar al área competente.
        </p>
        <Button asChild>
          <Link to="/consultas">
            Consultar / derivar a Asesoría Legal <ArrowRight />
          </Link>
        </Button>
      </div>
    );
  return (
    <div className="result-list">
      {results.map((p) => (
        <Link to="/tramites/$slug" params={{ slug: p.slug }} key={p.slug} className="result-item">
          <span className="result-icon">
            <FileText size={22} />
          </span>
          <div>
            <small>{categories.find((c) => c.id === p.category)?.short}</small>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
          </div>
          <ArrowRight size={20} />
        </Link>
      ))}
    </div>
  );
}
