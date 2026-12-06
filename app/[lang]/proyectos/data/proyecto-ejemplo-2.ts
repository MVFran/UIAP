import type { Proyecto } from "./types";

// Segundo proyecto de ejemplo. Sustituye este archivo por el contenido real o elimínalo.
export const proyectoEjemplo2: Proyecto = {
  slug: "proyecto-ejemplo-2",
  nombre: "Proyecto de ejemplo II",
  resumen: {
    es: "Otro bloque de prueba para mostrar cómo se acomodan varios proyectos en la ficha del colaborador.",
    en: "Another sample block to show how multiple projects are arranged on the collaborator's profile.",
  },
  descripcion: {
    es: "Este segundo proyecto de ejemplo sirve para comprobar la cuadrícula de bloques y la página de detalle cuando hay más de una entrada.\n\nPuedes borrar este archivo cuando tengas los proyectos reales.",
    en: "This second sample project checks the block grid and the detail page when there is more than one entry.\n\nYou can delete this file once you have the real projects.",
  },
  estado: { es: "En planeación", en: "In planning" },
  periodo: "2026",
  colaboradores: [" "],
};
