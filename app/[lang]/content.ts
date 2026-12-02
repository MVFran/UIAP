// Textos del sitio en ES/EN. Datos de profesores: perfiles públicos del Instituto de Geología (2026-11-29).
const es = {
  meta: {
    title: "UIAP · Unidad de Inteligencia Artificial en Paleontología",
    description: "Herramientas abiertas de análisis de datos, aumentación de datos y aprendizaje profundo para la paleontología. Del estrato al tensor.",
  },
  nav: { about: "Acerca de", professors: "Profesores", collaborators: "Colaboradores", brand: "Imagen institucional", theme: "Cambiar tema claro/oscuro", home: "UIAP, inicio" },
  hero: { eyebrow: "Paleontología computacional", name: "Unidad de Inteligencia Artificial en Paleontología", tag: "Del estrato al tensor.", cta: "Conoce la unidad", alt: "Símbolo UIAP: trilobite de datos" },
  about: {
    title: "Acerca de la UIAP",
    lead: "La UIAP reúne en un solo lugar las herramientas de inteligencia artificial que la paleontología necesita: del análisis de datos al aprendizaje profundo, aplicadas a fósiles reales y a preguntas científicas concretas.",
    mission: ["Misión", "Convertir el registro fósil en datos que se pueden analizar, compartir y reproducir.", "Desarrollamos métodos y software abierto de IA para la investigación paleontológica con la comunidad científica."],
    vision: ["Visión", "Ser el referente latinoamericano en paleontología computacional.", "Formamos estudiantes que dominan tanto el afloramiento como el código, y publicamos herramientas que cualquier laboratorio pueda usar."],
    pillars: [
      ["Análisis de datos", "Estadística, morfometría y visualización de colecciones y mediciones.", "p. ej. morfometría geométrica con landmarks 3D"],
      ["Aumentación de datos", "Ampliar conjuntos pequeños de especímenes sin perder validez biológica.", "p. ej. PaleoVoxPy: aumentación 3D por vóxeles"],
      ["Machine learning", "Clasificación, agrupamiento y modelos predictivos sobre rasgos fósiles.", "p. ej. clasificación de taxones a partir de caracteres"],
      ["Deep learning", "Redes neuronales para imágenes, tomografías y nubes de puntos.", "p. ej. segmentación de micro-CT de fósiles en matriz"],
    ],
  },
  professors: {
    title: "Profesores",
    lead: "Equipo académico del Departamento de Paleontología del Instituto de Geología que integra la unidad.",
    roles: ["Responsable de la unidad", "Investigador colaborador"],
    position: "Investigador Asociado C · Departamento de Paleontología",
    profile: "Perfil institucional ↗",
    photo: "Fotografía de",
    lines: [
      [
        "Paleontología cuantitativa y paleobiología del registro fósil mexicano",
        "Evolución morfológica en tiempo profundo",
        "Tasas de especiación, extinción y diversificación",
        "Aplicaciones informáticas para estudios evolutivos",
        "Patrones biogeográficos a lo largo de la historia de la Tierra",
      ],
      ["Paleoherpetología", "Morfología evolutiva", "Ecomorfología y biomecánica"],
    ],
  },
  collaborators: { title: "Colaboradores", lead: "El equipo que construye el software de la unidad, como PaleoVoxPy.", lead_dev: "Desarrollador principal", trainee: "Desarrollador en formación" },
  brand: {
    title: "Imagen institucional",
    lead: "Identidad 1.0: símbolo Trilobite de datos y paleta Negro Carbón. Descarga los archivos originales; no redibujes ni recolorees el logotipo.",
    kit: "Descargar kit completo (.zip)",
    manual: "Ver manual de identidad",
    symbols: "Símbolo",
    lockups: "Imagotipos",
    colors: "Color",
    type: "Tipografía",
    versions: {
      color: "Color · fondos claros",
      negativo: "Negativo · fondos oscuros",
      "una-tinta-carbon": "Una tinta · carbón",
      "una-tinta-blanco": "Una tinta · blanco",
      "una-tinta-lavanda": "Una tinta · lavanda",
    },
    lockupNames: { h: "Horizontal", v: "Vertical", light: "fondo claro", dark: "fondo oscuro" },
    roles: ["Base · superficies y texto", "Primario · eje, «IA» y acciones", "Fondos de color", "Acento · datos y detalles (máx. 5 %)"],
    fonts: [["Sora", "Titulares y logotipo"], ["IBM Plex Sans", "Texto"], ["IBM Plex Mono", "Datos y código"]],
  },
  footer: "Unidad de Inteligencia Artificial en Paleontología · Del estrato al tensor",
};

const en: typeof es = {
  meta: {
    title: "UIAP · Artificial Intelligence in Paleontology Unit",
    description: "Open tools for data analysis, data augmentation and deep learning in paleontology. From stratum to tensor.",
  },
  nav: { about: "About", professors: "Professors", collaborators: "Collaborators", brand: "Institutional identity", theme: "Toggle light/dark theme", home: "UIAP, home" },
  hero: { eyebrow: "Computational paleontology", name: "Artificial Intelligence in Paleontology Unit", tag: "From stratum to tensor.", cta: "Meet the unit", alt: "UIAP symbol: data trilobite" },
  about: {
    title: "About UIAP",
    lead: "UIAP brings together the artificial intelligence tools paleontology needs, from data analysis to deep learning, applied to real fossils and concrete scientific questions.",
    mission: ["Mission", "Turn the fossil record into data that can be analyzed, shared and reproduced.", "We develop open AI methods and software for paleontological research, together with the scientific community."],
    vision: ["Vision", "Become the Latin American reference in computational paleontology.", "We train students who master both the outcrop and the code, and we publish tools any lab can use."],
    pillars: [
      ["Data analysis", "Statistics, morphometrics and visualization of collections and measurements.", "e.g. geometric morphometrics with 3D landmarks"],
      ["Data augmentation", "Expanding small specimen sets without losing biological validity.", "e.g. PaleoVoxPy: 3D voxel augmentation"],
      ["Machine learning", "Classification, clustering and predictive models on fossil traits.", "e.g. classifying taxa from characters"],
      ["Deep learning", "Neural networks for images, CT scans and point clouds.", "e.g. micro-CT segmentation of fossils in matrix"],
    ],
  },
  professors: {
    title: "Professors",
    lead: "Academic team from the Department of Paleontology at the Instituto de Geología that makes up the unit.",
    roles: ["Head of the unit", "Collaborating researcher"],
    position: "Associate Researcher C · Department of Paleontology",
    profile: "Institutional profile ↗",
    photo: "Photo of",
    lines: [
      [
        "Quantitative paleontology and paleobiology of the Mexican fossil record",
        "Morphological evolution in deep time",
        "Speciation, extinction and diversification rates",
        "Software applications for evolutionary studies",
        "Biogeographic patterns throughout Earth's history",
      ],
      ["Paleoherpetology", "Evolutionary morphology", "Ecomorphology and biomechanics"],
    ],
  },
  collaborators: { title: "Collaborators", lead: "The team building the unit's software, such as PaleoVoxPy.", lead_dev: "Lead developer", trainee: "Trainee developer" },
  brand: {
    title: "Institutional identity",
    lead: "Identity 1.0: the Data Trilobite symbol and the Charcoal Black palette. Download the original files; don't redraw or recolor the logo.",
    kit: "Download full kit (.zip)",
    manual: "View identity manual (ES)",
    symbols: "Symbol",
    lockups: "Lockups",
    colors: "Color",
    type: "Typography",
    versions: {
      color: "Color · light backgrounds",
      negativo: "Negative · dark backgrounds",
      "una-tinta-carbon": "One ink · charcoal",
      "una-tinta-blanco": "One ink · white",
      "una-tinta-lavanda": "One ink · lavender",
    },
    lockupNames: { h: "Horizontal", v: "Vertical", light: "light background", dark: "dark background" },
    roles: ["Base · surfaces and text", "Primary · axis, “IA” and actions", "Color backgrounds", "Accent · data and details (max. 5%)"],
    fonts: [["Sora", "Headlines and logo"], ["IBM Plex Sans", "Body text"], ["IBM Plex Mono", "Data and code"]],
  },
  footer: "Artificial Intelligence in Paleontology Unit · From stratum to tensor",
};

export const content = { es, en };
export type Locale = keyof typeof content;
export const locales = Object.keys(content) as Locale[];
export const hasLocale = (l: string): l is Locale => l in content;
