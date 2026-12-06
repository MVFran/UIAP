import type { StaticImageData } from "next/image";

export type TextoBilingue = { es: string; en: string };

export type EnlaceProyecto = {
  label: string;
  href: string;
};

export type Proyecto = {
  slug: string;
  nombre: string;
  resumen: TextoBilingue;
  descripcion: TextoBilingue;
  estado?: TextoBilingue;
  periodo?: string;

  // Slugs de colaboradores, definidos en app/[lang]/colaboradores/data.ts.
  colaboradores: string[];

  enlaces?: EnlaceProyecto[];
  imagen?: StaticImageData;
};
