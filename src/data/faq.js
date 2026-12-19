// Preguntas frecuentes de la portada. La misma lista alimenta la sección visible y el
// JSON-LD FAQPage, así que las respuestas marcadas siempre coinciden con el texto visible.
export const FAQ = [
  {
    q: "¿Qué es SpaceX Launches Dashboard?",
    a: "Es un mini dashboard en React para consultar lanzamientos de SpaceX, ver el detalle de cada uno, ubicarlo en un mapa y generar reportes en PDF. Se desarrolló como prueba técnica para la vacante de Desarrollador en Amerisa Logistics.",
  },
  {
    q: "¿De dónde salen los datos de los lanzamientos?",
    a: "Un selector permite elegir la fuente: un archivo JSON local incluido en el proyecto o la API pública de SpaceX.",
  },
  {
    q: "¿Qué se puede hacer en la tabla de lanzamientos?",
    a: "Filtrar por nombre y por fecha, ordenar por columnas, abrir el detalle de cada lanzamiento con su imagen cuando está disponible y seleccionar uno o varios registros.",
  },
  {
    q: "¿Cómo se genera el reporte en PDF?",
    a: "Selecciona uno o varios lanzamientos y expórtalos. El PDF incluye un resumen, el detalle de cada registro y las imágenes cuando el servidor externo permite cargarlas.",
  },
  {
    q: "¿Con qué tecnologías está hecho?",
    a: "React y Vite con JavaScript, Material UI para la interfaz, Leaflet con React Leaflet para el mapa y jsPDF para los reportes.",
  },
];

export function faqJsonLd(faq = FAQ) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }).replace(/</g, "\\u003c");
}
