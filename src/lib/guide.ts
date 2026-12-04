export const official = "https://registrocivil.rionegro.gov.ar/";
export const legalContact = {
  email: "asesoria.legal@registrocivil.example",
  isFictional: true,
  sendingEnabled: false,
} as const;
export const documentReview = {
  responsibleRole: "registry-delegate",
  responsibleLabel: "Delegado de cada Registro Civil",
  status: "pending",
} as const;
export const categories = [
  {
    id: "nacimientos",
    name: "Inscripción de nacimientos y DNI",
    short: "Nacimientos y DNI",
    description: "Inscripción registral y documentación de identidad.",
    icon: "baby",
  },
  {
    id: "matrimonios",
    name: "Matrimonios y uniones convivenciales",
    short: "Matrimonios y uniones",
    description: "Celebración de matrimonio y registro de uniones.",
    icon: "rings",
  },
  {
    id: "reconocimientos",
    name: "Reconocimientos",
    short: "Reconocimientos",
    description: "Reconocimiento de la filiación y su inscripción.",
    icon: "users",
  },
  {
    id: "rectificaciones",
    name: "Rectificaciones de partidas",
    short: "Rectificaciones de partidas",
    description: "Corrección de errores u omisiones en actas.",
    icon: "file",
  },
  {
    id: "apellidos",
    name: "Adición de apellido",
    short: "Adición de apellido",
    description: "Consulta sobre incorporación de apellido.",
    icon: "signature",
  },
  {
    id: "genero",
    name: "Cambio de género / rectificación registral",
    short: "Identidad de género",
    description: "Rectificación registral conforme a la identidad de género.",
    icon: "identity",
  },
  {
    id: "oficios",
    name: "Expedientes de oficios judiciales",
    short: "Oficios judiciales",
    description: "Recepción y tratamiento de comunicaciones judiciales.",
    icon: "scale",
  },
  {
    id: "pasaportes",
    name: "Pasaportes",
    short: "Pasaportes",
    description: "Emisión y renovación del documento de viaje.",
    icon: "passport",
  },
] as const;
export type CategoryId = (typeof categories)[number]["id"];
export interface Procedure {
  slug: string;
  category: CategoryId;
  name: string;
  description: string;
  requirements: string[];
  steps: string[];
  source: string;
  sourceName: string;
  legal: string;
  desk: string;
  keywords: string;
}
const generalSteps = [
  "Consultar la fuente oficial y verificar la vigencia de la información.",
  "Presentar la documentación en la delegación, fuera de esta guía.",
  "El Oficial Público verifica competencia y documentación; ante dudas, deriva a Asesoría Legal.",
];
const pendingRequirements = [
  "La lista documental debe ser confirmada por la delegación según la normativa vigente. Esta ficha no establece requisitos adicionales.",
];
const base = {
  steps: generalSteps,
  requirements: pendingRequirements,
  source: official,
  sourceName: "Registro Civil de Río Negro · portal oficial",
  desk: "En mostrador se orienta y verifica la documentación. La resolución requiere confirmar el procedimiento vigente.",
  legal:
    "Derivar si hay dudas de competencia, documentación contradictoria o una situación no cubierta por la normativa verificada.",
};
export const procedures: Procedure[] = [
  {
    ...base,
    slug: "inscripcion-nacimiento",
    category: "nacimientos",
    name: "Inscripción de nacimiento",
    description:
      "Registrar el nacimiento y documentar el estado civil de la persona, como parte del derecho a la identidad.",
    requirements: [
      "Certificado de nacimiento y DNI de ambos progenitores, conforme al aviso del portal provincial. Confirmar la documentación aplicable a la situación particular.",
    ],
    source: official + "inscripciones/nacimientos",
    sourceName: "Registro Civil de Río Negro · Nacimientos",
    keywords: "inscripcion de nacimiento recién nacido bebe",
    legal:
      "Derivar nacimientos sin documentación suficiente, filiación controvertida o supuestos no cubiertos. No aplicar el circuito ordinario a una inscripción fuera de término sin verificación.",
  },
  {
    ...base,
    slug: "primer-dni",
    category: "nacimientos",
    name: "Primer DNI del recién nacido",
    description:
      "Gestionar la documentación nacional de identidad tras la inscripción del nacimiento.",
    requirements: [
      "Consultar en la delegación la documentación para el primer ejemplar. El portal provincial indica certificado de nacimiento y DNI de ambos progenitores.",
    ],
    source: official + "servicio/66/dni-pasaporte",
    sourceName: "Registro Civil de Río Negro · DNI / Pasaporte",
    keywords: "documento identidad primer dni bebe",
  },
  {
    ...base,
    slug: "matrimonio-civil",
    category: "matrimonios",
    name: "Matrimonio civil",
    description: "Solicitar la celebración de un matrimonio ante el Registro Civil.",
    requirements: [
      "DNI de ambos contrayentes y de los testigos.",
      "Si hubo un matrimonio anterior, consultar la documentación que acredita su disolución en la fuente oficial.",
      "Verificar la solicitud y demás documentación vigente con la delegación; esta ficha no sustituye la lista oficial.",
    ],
    source: official + "tramite/10/matrimonios",
    sourceName: "Registro Civil de Río Negro · Matrimonios",
    keywords: "casamiento casar matrimonio",
    legal:
      "Derivar impedimentos, dudas sobre capacidad, documentación extranjera no validada o controversias sobre el estado civil.",
  },
  {
    ...base,
    slug: "union-convivencial",
    category: "matrimonios",
    name: "Inscripción de unión convivencial",
    description: "Consultar la inscripción de una unión convivencial en el registro competente.",
    keywords: "convivencia convivientes union pareja",
    legal:
      "Derivar controversias sobre los presupuestos legales de la unión o antecedentes registrales incompatibles.",
  },
  {
    ...base,
    slug: "reconocimiento-filiacion",
    category: "reconocimientos",
    name: "Reconocimiento de filiación",
    description:
      "Consultar el reconocimiento y su incorporación al acta de nacimiento, según el régimen legal aplicable.",
    keywords: "reconocer hijo hija paternidad filiacion",
    legal:
      "Derivar si existe una filiación previamente inscripta incompatible, impugnación, conflicto o duda sobre la capacidad para el acto.",
  },
  {
    ...base,
    slug: "rectificar-partida-nacimiento",
    category: "rectificaciones",
    name: "Rectificación de partida de nacimiento",
    description:
      "Solicitar la corrección de errores materiales u omisiones en una partida inscripta en Río Negro.",
    requirements: [
      "Partidas pertinentes para la consulta presencial.",
      "Identificación del titular mayor de edad o acreditación del vínculo del familiar que consulta. La delegación puede requerir documentación adicional.",
    ],
    source: official + "tramite/15/rectificacion-actas",
    sourceName: "Registro Civil de Río Negro · Rectificación de Actas",
    keywords: "rectificar partida error nombre fecha nacimiento corregir",
    desk: "En mostrador se recibe la consulta y verifica si se trata de un error material u omisión. Solo se continúa por vía administrativa cuando la competencia está confirmada.",
    legal:
      "Derivar cambios sustanciales, contradicciones documentales o dudas sobre la procedencia de la vía administrativa.",
  },
  {
    ...base,
    slug: "rectificar-partida-matrimonio",
    category: "rectificaciones",
    name: "Rectificación de partida de matrimonio",
    description:
      "Consultar la corrección de errores materiales u omisiones en el acta de matrimonio.",
    requirements: [
      "Partidas pertinentes y acreditación de identidad o vínculo para la consulta. Verificar documentos adicionales en la delegación.",
    ],
    source: official + "tramite/15/rectificacion-actas",
    sourceName: "Registro Civil de Río Negro · Rectificación de Actas",
    keywords: "rectificar partida matrimonio corregir acta",
  },
  {
    ...base,
    slug: "adicion-apellido",
    category: "apellidos",
    name: "Adición de apellido",
    description:
      "Consultar la incorporación de un apellido y la vía registral que corresponde según la situación del solicitante.",
    keywords: "adicion de apellido agregar segundo apellido materno paterno",
    legal:
      "Derivar cuando la petición exceda el supuesto administrativo confirmado, haya oposición o requiera interpretar antecedentes de filiación.",
  },
  {
    ...base,
    slug: "rectificacion-identidad-genero",
    category: "genero",
    name: "Rectificación registral por identidad de género",
    description:
      "Consultar la rectificación registral de sexo y cambio de nombre de pila e imagen conforme al marco de identidad de género.",
    source: "https://www.argentina.gob.ar/normativa/nacional/decreto-1007-2012-199174/texto",
    sourceName: "Decreto 1007/2012 · reglamentación de Ley 26.743",
    keywords: "cambio de genero sexo identidad nombre rectificacion registral",
    legal:
      "No derivar por la identidad de género en sí misma. Consultar a Asesoría Legal ante un supuesto no cubierto, conflicto de representación o duda de competencia. No exigir intervenciones médicas como condición.",
  },
  {
    ...base,
    slug: "oficio-judicial",
    category: "oficios",
    name: "Recepción de oficio judicial",
    description:
      "Identificar el canal oficial de recepción y el área competente para una comunicación judicial.",
    source: official + "envio-oficios-judiciales-via-electronica",
    sourceName: "Registro Civil de Río Negro · Oficios judiciales",
    keywords: "expediente oficio judicial sentencia juez",
    desk: "En mostrador se orienta sobre el canal oficial y se verifica la recepción. No se interpreta ni modifica el alcance de una orden judicial.",
    legal:
      "Derivar órdenes ambiguas, incompatibilidades registrales o dudas sobre autenticidad y competencia antes de ejecutar una modificación.",
  },
  {
    ...base,
    slug: "pasaporte",
    category: "pasaportes",
    name: "Solicitud de pasaporte",
    description: "Gestionar el documento de viaje argentino mediante el organismo competente.",
    requirements: [
      "DNI vigente. Para menores, consultar los requisitos de representación y documentación en la fuente oficial actualizada.",
      "Verificar requisitos, modalidades y valores vigentes directamente en el canal oficial.",
    ],
    source: official + "tramite/20/consultas-pasaporte",
    sourceName: "Registro Civil de Río Negro · Consultas de pasaporte",
    keywords: "pasaporte viaje viajar extranjero",
    desk: "En mostrador se orienta y recibe la solicitud ordinaria cuando están confirmadas identidad, documentación y competencia.",
    legal:
      "Derivar conflictos de representación de menores, restricciones judiciales o documentación contradictoria.",
  },
  {
    ...base,
    slug: "renovacion-pasaporte",
    category: "pasaportes",
    name: "Renovación de pasaporte",
    description:
      "Consultar la emisión de un nuevo ejemplar de pasaporte por vencimiento u otra causa.",
    source: official + "servicio/66/dni-pasaporte",
    sourceName: "Registro Civil de Río Negro · DNI / Pasaporte",
    keywords: "renovar renovacion vencido nuevo ejemplar pasaporte",
  },
];
export function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
export function searchProcedures(query: string, category?: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return procedures.filter(
    (p) =>
      (!category || p.category === category) &&
      words.every((w) => normalize(p.name + " " + p.keywords + " " + p.description).includes(w)),
  );
}
export const baseline = {
  period: "Octubre 2026",
  consultations: 18,
  binder: 55.6,
  legal: 44.4,
  delay: 2.81,
};
export function internalAccess(authorized: boolean) {
  return authorized
    ? "Instructivos y resoluciones internos: incorporación pendiente de aprobación institucional. No hay documentos internos validados cargados."
    : "Contenido reservado a personal autorizado";
}
export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Guía Digital · Río Colorado` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Guía Digital · Río Colorado` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
