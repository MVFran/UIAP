import type { Proyecto } from "./types";
import { morphoNet } from "./morpho-net";
import { proyectoEjemplo2 } from "./proyecto-ejemplo-2";

// Agrega aquí cada proyecto nuevo:
// 1) crea un archivo en esta carpeta;
// 2) impórtalo arriba;
// 3) añádelo al arreglo.
export const proyectos: Proyecto[] = [morphoNet, proyectoEjemplo2];

export const getProyecto = (slug: string) => proyectos.find((p) => p.slug === slug);

export type { Proyecto } from "./types";
