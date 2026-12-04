import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, ExternalLink, Clock3, Info } from "lucide-react";
import { PageHeading } from "@/components/guide-shell";
import { baseline, meta, procedures, documentReview } from "@/lib/guide";
export const Route = createFileRoute("/fuentes")({
  head: () =>
    meta(
      "Fuentes y actualización",
      "Protocolo de verificación documental, control de fuentes y línea de base de octubre de 2026.",
    ),
  component: Sources,
});
function Sources() {
  const sources = [
    ...new Map(procedures.map((p) => [p.source, { name: p.sourceName, url: p.source }])).values(),
  ];
  return (
    <div className="page-width content-page">
      <PageHeading
        eyebrow="TRAZABILIDAD DOCUMENTAL"
        title="Fuentes y actualización"
        description="El respaldo de cada orientación es una fuente oficial identificable. La consulta de una fuente no equivale a su aprobación institucional."
      />
      <div className="notice warning-notice">
        <Clock3 size={20} />
        <div>
          <strong>Revisión institucional pendiente</strong>
          <p>
            Las fichas son datos de prueba del piloto. Deben ser aprobadas y revisadas por el
            delegado de cada Registro Civil antes de utilizarlas para resolver un trámite.
          </p>
        </div>
      </div>
      <section className="info-section">
        <h2>
          <BookOpen size={21} /> Protocolo de verificación documental
        </h2>
        <div className="protocol-grid">
          {[
            {
              title: "Digitalizar y clasificar",
              text: "Relevar biblioratos y normativa, identificar el origen de cada documento y excluir datos personales.",
            },
            {
              title: "Contrastar y validar",
              text: "Comparar con la publicación oficial vigente. Registrar cambios y someter la ficha a revisión del delegado de cada Registro Civil.",
            },
            {
              title: "Aprobar y mantener",
              text: "Registrar responsable y fecha de revisión. Ante contradicciones o falta de respaldo, suspender la orientación y derivar.",
            },
          ].map((s, i) => (
            <div className="protocol-step" key={s.title}>
              <span>{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="info-section">
        <h2>Control de fuentes oficiales</h2>
        <div className="table-wrap">
          <table className="sources-table">
            <thead>
              <tr>
                <th>FUENTE OFICIAL</th>
                <th>ÚLTIMA REVISIÓN</th>
                <th>RESPONSABLE DE REVISIÓN</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s) => (
                <tr key={s.url}>
                  <td>
                    <a href={s.url} target="_blank" rel="noreferrer">
                      {s.name}
                      <ExternalLink size={13} />
                    </a>
                  </td>
                  <td>
                    <span className="review-badge">
                      <Clock3 size={11} /> Revisión pendiente
                    </span>
                  </td>
                  <td>{documentReview.responsibleLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="info-section">
        <div className="baseline-heading">
          <h2>Indicadores de línea de base</h2>
          <span>{baseline.period} · Relevamiento en papel</span>
        </div>
        <div className="metric-grid">
          <div className="metric">
            <strong>18</strong>
            <span>Consultas relevadas</span>
          </div>
          <div className="metric">
            <strong>55,6 %</strong>
            <span>Resueltas con bibliorato</span>
          </div>
          <div className="metric">
            <strong>44,4 %</strong>
            <span>Derivadas a Asesoría Legal</span>
          </div>
          <div className="metric">
            <strong>
              2,81 <small className="text-base">días</small>
            </strong>
            <span>Demora promedio</span>
          </div>
        </div>
        <p className="baseline-note">
          Datos del relevamiento aportado para el piloto. Son una línea de base, no resultados de
          desempeño de esta guía.
        </p>
      </section>
      <div className="notice">
        <Info size={20} />
        <div>
          <strong>La vigencia se verifica en el origen</strong>
          <p>
            Esta guía no fija montos ni plazos. Consultá siempre la publicación oficial y las
            instrucciones aprobadas de la delegación.
          </p>
        </div>
      </div>
    </div>
  );
}
