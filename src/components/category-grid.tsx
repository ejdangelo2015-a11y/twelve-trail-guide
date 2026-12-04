import { Link } from "@tanstack/react-router";
import { ArrowRight, FileText } from "lucide-react";
import { categories, procedures } from "@/lib/guide";
import { categoryIcons } from "./guide-shell";
export function CategoryGrid() {
  return (
    <div className="category-grid">
      {categories.map((c, i) => {
        const Icon = categoryIcons[c.icon] ?? FileText;
        const count = procedures.filter((p) => p.category === c.id).length;
        return (
          <Link key={c.id} to="/categorias" search={{ categoria: c.id }} className="category-card">
            <div className="category-top">
              <span className={`category-icon tone-${i % 4}`}>
                <Icon size={25} strokeWidth={1.65} />
              </span>
              <ArrowRight size={18} className="category-arrow" />
            </div>
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <div className="category-meta">
              <FileText size={13} />
              {count} {count === 1 ? "ficha disponible" : "fichas disponibles"}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
