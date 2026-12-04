import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Globe,
  Mail,
  Building2,
  ArrowUpRight,
  ShieldCheck,
  Download,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/guide-shell";
import { categories, meta, official, legalContact } from "@/lib/guide";
export const Route = createFileRoute("/consultas")({
  head: () =>
    meta(
      "Consultas y derivación",
      "Canales oficiales, mesa de ayuda interna y circuito de consulta a Asesoría Legal del Registro Civil.",
    ),
  component: Consultations,
});
function Consultations() {
  const [category, setCategory] = useState("Caso no cubierto");
  const [reason, setReason] = useState("");
  const [prepared, setPrepared] = useState(false);
  function downloadDraft() {
    const text = `BORRADOR DE CONSULTA INTERNA — NO ENVIADO\nRegistro Civil · Delegación Río Colorado\n\nDestinatario de ejemplo: ${legalContact.email} — CORREO FICTICIO, NO ENVIAR\n\nCategoría: ${category}\nMotivo general: ${reason.trim() || "Caso no cubierto en la guía."}\n\nSolicito orientación sobre competencia, documentación y vía aplicable.\nFuente y antecedentes documentales: completar únicamente en el expediente institucional autorizado.\nCanal real: correo institucional / expediente a Asesoría Legal, a confirmar por la delegación. El correo de ejemplo no es un canal oficial.\n\nNo incorporar datos personales o reservados a este borrador. Ley 25.326.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "borrador-consulta-interna.txt";
    anchor.click();
    URL.revokeObjectURL(url);
    setPrepared(true);
  }
  return (
    <div className="page-width content-page">
      <PageHeading
        eyebrow="ORIENTACIÓN Y ESCALAMIENTO"
        title="Consultas y derivación"
        description="Cuando un caso no esté cubierto o requiera interpretación jurídica, consultá al área competente. La guía no sustituye el criterio del Oficial Público."
      />
      <div className="channel-grid">
        <section className="channel">
          <Globe size={25} />
          <h2>Portal oficial</h2>
          <p>Información provincial, trámites, delegaciones y canales de consulta publicados.</p>
          <a href={official} target="_blank" rel="noreferrer">
            Registro Civil de Río Negro <ArrowUpRight size={14} />
          </a>
        </section>
        <section className="channel">
          <Building2 size={25} />
          <h2>Mesa de ayuda interna</h2>
          <p>
            Consultar al Oficial Público o al referente de la delegación para verificar el
            procedimiento y la competencia.
          </p>
          <span className="review-badge">Referente por confirmar</span>
        </section>
        <section className="channel">
          <Mail size={25} />
          <h2>Asesoría Legal</h2>
          <p>
            Correo de ejemplo para el piloto. No es un canal oficial y no permite enviar consultas.
          </p>
          <p className="break-all text-primary">{legalContact.email}</p>
          <span className="review-badge">Ficticio · No enviar</span>
        </section>
      </div>
      <section className="info-section">
        <h2>Circuito de derivación</h2>
        <div className="protocol-grid">
          {[
            {
              title: "Identificar el alcance",
              text: "Verificar la ficha, su fuente y el supuesto que no está cubierto o genera dudas.",
            },
            {
              title: "Preparar la consulta",
              text: "Describir el problema jurídico en términos generales. La documentación reservada circula solo en el expediente autorizado.",
            },
            {
              title: "Derivar y registrar",
              text: "Enviar por correo institucional o expediente a Asesoría Legal. Registrar la respuesta en el sistema institucional habilitado.",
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
        <h2>Borrador de consulta interna</h2>
        <div className="notice">
          <ShieldCheck size={20} />
          <div>
            <strong>Sin datos personales ni reservados</strong>
            <p>
              No ingreses nombres, DNI, domicilios, números de expediente identificables ni
              información de ciudadanos. Este borrador no se envía desde la guía.
            </p>
          </div>
        </div>
        <form
          className="consultation-form"
          onSubmit={(e) => {
            e.preventDefault();
            downloadDraft();
          }}
        >
          <label htmlFor="consultation-category">Categoría de la consulta</label>
          <select
            id="consultation-category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPrepared(false);
            }}
          >
            <option>Caso no cubierto</option>
            {categories.map((c) => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>
          <label htmlFor="consultation-reason">
            Motivo general, sin datos de ciudadanos (opcional)
          </label>
          <textarea
            id="consultation-reason"
            maxLength={1000}
            placeholder="Ej.: dudas sobre la vía administrativa aplicable a una rectificación."
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setPrepared(false);
            }}
          />
          <p>
            El texto permanece solo durante esta sesión. La descarga es un borrador de trabajo, no
            una derivación realizada.
          </p>
          <Button type="submit">
            <Download /> Descargar borrador
          </Button>
          {prepared && (
            <div role="status" className="form-message">
              <CheckCircle2 size={16} className="inline mr-2" />
              Borrador descargado. No se envió ningún correo ni se abrió un expediente. Confirmá el
              destinatario y utilizá el canal institucional.
            </div>
          )}
        </form>
      </section>
    </div>
  );
}
