import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck,
  BookCheck,
  CircleOff,
  GitBranch,
  LockKeyhole,
  UserRoundCheck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/guide-shell";
import { meta } from "@/lib/guide";
export const Route = createFileRoute("/uso-ia")({
  head: () =>
    meta(
      "Uso responsable de IA",
      "Gobernanza de IA, fuentes aprobadas, derivación obligatoria y protección de datos según Ley 25.326.",
    ),
  component: ResponsibleAI,
});
const rules = [
  {
    icon: BookCheck,
    title: "Solo fuentes aprobadas",
    text: "Cualquier asistencia debe basarse exclusivamente en documentos oficiales aprobados por el responsable institucional. Debe identificar la fuente y su vigencia.",
  },
  {
    icon: CircleOff,
    title: "Cero invención de requisitos, costos o plazos",
    text: "No completar información faltante por inferencia ni presentar una respuesta generada como norma. Si una fuente no confirma el dato, indicar que requiere verificación.",
  },
  {
    icon: GitBranch,
    title: "Derivación obligatoria ante casos no cubiertos",
    text: "Cuando la guía no cubra un supuesto, haya contradicciones o dudas jurídicas, detener la orientación y consultar a Asesoría Legal por el canal institucional.",
  },
  {
    icon: LockKeyhole,
    title: "Protección estricta de datos personales",
    text: "Está prohibido ingresar nombres, DNI, domicilios o datos reservados de ciudadanos. Las consultas y observaciones deben ser abstractas y no permitir identificar personas. Ley 25.326.",
  },
  {
    icon: UserRoundCheck,
    title: "La decisión sigue siendo del personal competente",
    text: "La guía es una herramienta de consulta. No reemplaza al Oficial Público, la revisión institucional ni el asesoramiento jurídico. El acceso simulado no constituye una autorización real.",
  },
];
function ResponsibleAI() {
  return (
    <div className="page-width content-page">
      <PageHeading
        eyebrow="GOBERNANZA Y PROTECCIÓN DE DATOS"
        title="Uso responsable de IA"
        description="Criterios institucionales para una asistencia segura, verificable y subordinada a la normativa vigente."
      />
      <div className="notice">
        <ShieldCheck size={22} />
        <div>
          <strong>La fuente oficial siempre tiene prioridad</strong>
          <p>
            La guía no genera respuestas jurídicas ni utiliza servicios de IA en este prototipo.
          </p>
        </div>
      </div>
      <div className="governance-list">
        {rules.map((r) => (
          <section className="governance-rule" key={r.title}>
            <span>
              <r.icon size={23} />
            </span>
            <div>
              <h2>{r.title}</h2>
              <p>{r.text}</p>
            </div>
          </section>
        ))}
      </div>
      <p className="ai-status">Ante cualquier duda de alcance, consultá antes de continuar.</p>
      <Button asChild className="mt-4">
        <Link to="/consultas">
          Consultas y derivación <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
