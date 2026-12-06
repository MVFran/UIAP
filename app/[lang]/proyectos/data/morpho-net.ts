import type { Proyecto } from "./types";

// Proyecto de ejemplo. Sustituye este archivo por el contenido real o elimínalo.
export const morphoNet: Proyecto = {
  slug: "MorphoNet",
  nombre: "MorphoNet",
  resumen: {
    es: "Modelo de Deep Learning para la colocación automática de Landmarks.",
    en: "Deep Learning model for automatic landmark placement.",
  },
  descripcion: {
    es: "En la paleontología, la colocación de landmarks es un paso crucial para el análisis morfológico de fósiles. Morphonet es un modelo de Deep Learning que automatiza este proceso, permitiendo a los investigadores obtener resultados precisos y consistentes en menos tiempo. Este proyecto busca mejorar la eficiencia y la reproducibilidad en estudios morfológicos, facilitando la investigación en paleontología computacional.\n\nSe utilizó un modelo preentreando de EfficientNetB0, además de una capa DSNT para la predicción de landmarks. El modelo fue entrenado con un conjunto de datos de imágenes de fósiles y sus correspondientes landmarks, y se evaluó su desempeño en un conjunto de prueba independiente. Los resultados muestran que Morphonet puede predecir landmarks con alta precisión y consistencia, lo que sugiere que es una herramienta prometedora para la investigación en paleontología computacional.",
    en: "In paleontology, landmark placement is a crucial step for the morphological analysis of fossils. Morphonet is a Deep Learning model that automates this process, allowing researchers to obtain accurate and consistent results in less time. This project aims to improve efficiency and reproducibility in morphological studies, facilitating research in computational paleontology. \n\nA pre-trained EfficientNetB0 model was used, along with a DSNT layer for landmark prediction. The model was trained with a dataset of fossil images and their corresponding landmarks, and its performance was evaluated on an independent test set. The results show that Morphonet can predict landmarks with high accuracy and consistency, suggesting that it is a promising tool for research in computational paleontology.",
  },
  estado: { es: "En desarrollo", en: "In development" },
  periodo: "2026",
  colaboradores: ["francisco-miranda-vazquez"],
};
