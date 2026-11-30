"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";

const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => { const m = matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

export type Persona = { nombre: string; rol: string; foto: StaticImageData; sitio?: string; trainee?: boolean };

const INTERVALO = 4000; // ms que se muestra cada persona

// Presentación tipo amarox.dev: una persona destacada en grande que rota sola;
// la fila de abajo permite elegir y muestra el avance. Pausa al pasar el cursor.
export function Team({ personas, label, photo }: { personas: Persona[]; label: string; photo: string }) {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const quieto = useSyncExternalStore(subRM, () => matchMedia(RM).matches, () => false);

  useEffect(() => {
    if (pausa || quieto) return;
    const t = setTimeout(() => setActual((i) => (i + 1) % personas.length), INTERVALO);
    return () => clearTimeout(t);
  }, [actual, pausa, quieto, personas.length]);

  const p = personas[actual];
  return (
    <div className="team" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
      <div className="team-feature" key={actual} aria-live="polite">
        <Image src={p.foto} alt={`${photo} ${p.nombre}`} width={480} height={480} sizes="(max-width: 760px) 100vw, 440px" preload={actual === 0} />
        <div className="body">
          <span className="eyebrow">{label} · {String(actual + 1).padStart(2, "0")} / {String(personas.length).padStart(2, "0")}</span>
          <h3>{p.nombre}</h3>
          <span className={p.trainee ? "chip trainee" : "chip"}>{p.rol}</span>
          {p.sitio && <a href={p.sitio} target="_blank" rel="noopener noreferrer">{p.sitio.replace("https://", "")} ↗</a>}
        </div>
      </div>
      <div className="team-strip" role="tablist" aria-label={label}>
        {personas.map((x, i) => (
          <button
            key={x.nombre}
            type="button"
            role="tab"
            aria-selected={i === actual}
            className="team-thumb"
            onClick={() => setActual(i)}
            onFocus={() => setPausa(true)}
            onBlur={() => setPausa(false)}
          >
            <Image src={x.foto} alt="" width={96} height={96} />
            <span>{x.nombre}</span>
            {i === actual && !quieto && <i key={String(pausa)} className="bar" style={{ animationDuration: `${INTERVALO}ms`, animationPlayState: pausa ? "paused" : "running" }} />}
          </button>
        ))}
      </div>
    </div>
  );
}
