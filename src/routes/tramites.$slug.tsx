import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  ChevronRight,
  FileCheck2,
  LockKeyhole,
  ExternalLink,
  Clock3,
  ArrowRight,
  ThumbsUp,
  ThumbsDown,
  Info,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccessControl, useAccess } from "@/components/guide-shell";
import {
  categories,
  procedures,
  meta,
  internalAccess,
  documentReview,
  legalContact,
} from "@/lib/guide";
export const Route = createFileRoute("/tramites/$slug")({
  loader: ({ params }) => {
    const procedure = procedures.find((p) => p.slug === params.slug);
    if (!procedure) throw notFound();
    return procedure;
  },
  head: ({ loaderData }) =>
    meta(
      loaderData?.name ?? "Ficha no disponible",
      loaderData?.description ??
        "La ficha solicitada no está disponible en la guía del Registro Civil.",
    ),
  component: ProcedurePage,
});
function PilotEvaluation({ slug }: { slug: string }) {
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <form
      className="pilot"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
    >
      <h2 className="pilot-title">Evaluación de prueba piloto</h2>
      <div className="pilot-question">
        <span>¿Fue clara y útil esta ficha?</span>
        <Button
          type="button"
          variant={vote === "yes" ? "secondary" : "outline"}
          size="sm"
          aria-pressed={vote === "yes"}
          onClick={() => {
            setVote("yes");
            setSaved(false);
          }}
        >
          <ThumbsUp /> Sí
        </Button>
        <Button
          type="button"
          variant={vote === "no" ? "secondary" : "outline"}
          size="sm"
          aria-pressed={vote === "no"}
          onClick={() => {
            setVote("no");
            setSaved(false);
          }}
        >
          <ThumbsDown /> No
        </Button>
      </div>
      <label htmlFor={`notes-${slug}`} className="text-xs text-muted-foreground">
        Observaciones (opcional, sin datos personales)
      </label>
      <textarea
        id={`notes-${slug}`}
        className="mt-2"
        value={notes}
        maxLength={1000}
        onChange={(e) => {
          setNotes(e.target.value);
          setSaved(false);
        }}
        placeholder="Comentarios sobre la claridad de la información…"
      />
      <div className="pilot-submit">
        <Button variant="outline" size="sm" disabled={!vote} type="submit">
          Evaluar ficha
        </Button>
        {saved && <span role="status">Gracias. Evaluación simulada en esta sesión.</span>}
      </div>
      <p>
        Prueba de interacción: las respuestas no se envían ni se conservan al salir de la ficha.
      </p>
    </form>
  );
}
function ProcedurePage() {
  const procedure = Route.useLoaderData();
  const category = categories.find((c) => c.id === procedure.category);
  const { authorized } = useAccess();
  return (
    <div className="page-width content-page">
      <div className="breadcrumbs">
        <Link to="/">Inicio</Link>
        <ChevronRight size={12} />
        <Link to="/categorias">Categorías</Link>
        <ChevronRight size={12} />
        <Link to="/categorias" search={{ categoria: procedure.category }}>
          {category?.short}
        </Link>
      </div>
      <div className="page-heading">
        <span className="eyebrow">{category?.name}</span>
        <h1>{procedure.name}</h1>
        <p>Ficha de consulta interna · Registro Civil de Río Colorado</p>
      </div>
      <div className="notice warning-notice">
        <Clock3 size={19} />
        <div>
          <strong>Ficha piloto · Revisión pendiente</strong>
          <p>
            Orientación preliminar con fuentes oficiales identificadas. No utilizar para resolver un
            trámite hasta la aprobación institucional.
          </p>
        </div>
      </div>
      <div className="procedure-layout">
        <div className="procedure-body">
          <section>
            <h2>¿Para qué sirve?</h2>
            <p>{procedure.description}</p>
          </section>
          <section>
            <h2>¿Qué debo preparar?</h2>
            <ul>
              {procedure.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="notice">
              <Info size={18} />
              <div>
                <strong>Verificá la vigencia en la fuente oficial</strong>
                <p>Los requisitos pueden cambiar. La guía no establece montos ni plazos fijos.</p>
                <a
                  className="official-link"
                  href={procedure.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  Consultar publicación oficial <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </section>
          <section>
            <h2>Pasos generales</h2>
            <ol className="step-list">
              {procedure.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>
          <section>
            <h2>¿Dónde consulto?</h2>
            <p>
              Registro Civil y Capacidad de las Personas · Delegación Río Colorado. El Oficial
              Público confirma la competencia y el circuito vigente.
            </p>
            <a href={procedure.source} target="_blank" rel="noreferrer" className="official-link">
              {procedure.sourceName}
              <ExternalLink size={13} />
            </a>
          </section>
          <div className="derivation-panel">
            <h2>
              <ShieldCheck size={20} className="inline mr-2" />
              Alcance y criterio de derivación
            </h2>
            <h3>En mostrador</h3>
            <p>{procedure.desk}</p>
            <h3>Derivar a Asesoría Legal</h3>
            <p>{procedure.legal}</p>
            <h3>Canal institucional</h3>
            <p>
              Correo de ejemplo: <span className="break-all">{legalContact.email}</span> (ficticio ·
              no enviar). Para una derivación real, confirmar con la delegación el correo
              institucional o expediente autorizado. No enviar documentación reservada desde esta
              guía.
            </p>
            <Button asChild>
              <Link to="/consultas">
                Consultar / preparar derivación <ArrowRight />
              </Link>
            </Button>
          </div>
          <PilotEvaluation key={procedure.slug} slug={procedure.slug} />
        </div>
        <aside className="procedure-sidebar">
          <section className="trace-panel">
            <h2>
              <FileCheck2 size={20} />
              Trazabilidad documental
            </h2>
            <dl>
              <div>
                <dt>Fuente normativa / documental</dt>
                <dd>
                  <a href={procedure.source} target="_blank" rel="noreferrer">
                    {procedure.sourceName}
                    <ExternalLink size={13} />
                  </a>
                </dd>
              </div>
              <div>
                <dt>Última revisión</dt>
                <dd>
                  <span className="review-badge">
                    <Clock3 size={12} /> Revisión pendiente
                  </span>
                </dd>
              </div>
              <div>
                <dt>Responsable de revisión</dt>
                <dd>{documentReview.responsibleLabel}</dd>
              </div>
            </dl>
          </section>
          <section className="internal-panel">
            <h2>
              <LockKeyhole size={19} />
              Referencia interna del personal
            </h2>
            <p role="status">{internalAccess(authorized)}</p>
            {authorized && (
              <p>
                No se han inventado instructivos ni resoluciones. Incorporar solo documentos
                aprobados, sin información de ciudadanos.
              </p>
            )}
            <AccessControl />
          </section>
        </aside>
      </div>
    </div>
  );
}
