import type { StaticImageData } from "next/image";
import fotoAlan from "@/public/equipo/alan-amaro.webp";
import fotoAngel from "@/public/equipo/angel-angeles.webp";
import fotoFrancisco from "@/public/equipo/francisco.webp";
import fotoKevin from "@/public/equipo/kevin-isaac.webp";
import fotoAdmin from "@/public/equipo/admin-zaid.webp";

export type RolColaborador = "lead_dev" | "trainee";

export type EnlaceColaborador = {
  label: string;
  href: string;
};

export type Colaborador = {
  slug: string;
  nombre: string;
  rol: RolColaborador;
  foto: StaticImageData;
  sitio?: string;
  correo?: string;

  // Campos opcionales: la ficha los muestra solo cuando existen.
  bio?: { es: string; en: string };
  areas?: { es: string[]; en: string[] };
  enlaces?: EnlaceColaborador[];
};

// Fuente única del equipo. Para añadir a alguien:
// 1) sube su foto a public/equipo/ y impórtala aquí;
// 2) añade un objeto al arreglo. La ruta /[lang]/colaboradores/[slug] se genera sola.
export const colaboradores: Colaborador[] = [
  {
    slug: "alan-gabriel-amaro-colin",
    nombre: "Alan Gabriel Amaro Colin",
    rol: "lead_dev",
    foto: fotoAlan,
    sitio: "https://amarox.dev",
  },
  {
    slug: "angel-angeles-cortes",
    nombre: "Angel Angeles Cortes",
    rol: "lead_dev",
    foto: fotoAngel,
  },
  {
    slug: "francisco-miranda-vazquez",
    nombre: "Francisco Miranda Vázquez",
    rol: "lead_dev",
    foto: fotoFrancisco,
    sitio: "https://web-page-two-phi.vercel.app/",

    bio: {
      es: "Soy egresado de la carrera de Física de la UNAM y colaboro de manera activa en la Unidad de Inteligencia Artificial en Paleontología (UIAP), donde me enfoco en el desarrollo de software científico y en la aplicación de modelos de aprendizaje profundo para resolver u optimizar tareas dentro del campo de la paleontología. Me interesa la investigación en paleontología computacional y la creación de herramientas que faciliten el análisis de datos en este campo.",
      en: "I am a graduate of the Physics program at UNAM and actively collaborate in the Artificial Intelligence Unit in Paleontology (UIAP), where I focus on scientific software development and the application of deep learning models to solve or optimize tasks within the field of paleontology. I am interested in research in computational paleontology and in creating tools that facilitate data analysis in this field.",
    },
    areas: {
      es: [
        "Paleontología computacional",
        "Aprendizaje profundo",
        "Análisis de datos",
        "Desarrollo de software científico",
      ],
      en: [
        "Computational paleontology",
        "Deep learning",
        "Data analysis",
        "Scientific software development",
      ],
    },
    enlaces: [
      { label: "GitHub", href: "https://github.com/MVFran" },
      { label: "LinkedIn", href: "https://linkedin.com/in/francisco-miranda-vazquez" },
    ],
  },
  {
    slug: "kevin-isaac",
    nombre: "Kevin Isaac",
    rol: "lead_dev",
    foto: fotoKevin,
  },
  {
    slug: "admin-zaid-ibanez",
    nombre: "Admin Zaid Ibañez",
    rol: "trainee",
    foto: fotoAdmin,
  },
];

export const getColaborador = (slug: string) => colaboradores.find((c) => c.slug === slug);
