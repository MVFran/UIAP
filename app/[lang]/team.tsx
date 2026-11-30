"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

const RM = "(prefers-reduced-motion: reduce)";
const subRM = (cb: () => void) => { const m = matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

export type Persona = { nombre: string; rol: string; foto: StaticImageData; sitio?: string; trainee?: boolean };

const INTERVALO = 4000; // ms que se muestra cada persona

// Semilla aleatoria solo en el navegador; el servidor usa 0 (orden fijo) para que la hidratación coincida.
const SEMILLA = typeof window === "undefined" ? 0 : Math.floor(Math.random() * 2 ** 31) + 1;
const sinSuscripcion = () => () => {};

// Fisher–Yates con PRNG determinista (mulberry32). Semilla 0 = orden original.
// evitar: índice que no puede ir primero (el último de la ronda anterior), para no repetir seguido.
export function barajar(n: number, semilla: number, evitar?: number) {
  const o = Array.from({ length: n }, (_, i) => i);
  if (!semilla) return o;
  let s = semilla >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  if (n > 1 && o[0] === evitar) [o[0], o[1]] = [o[1], o[0]];
  return o;
}

// Presentación tipo amarox.dev: una persona destacada en grande que rota sola;
// la fila de abajo permite elegir y muestra el avance. Pausa al pasar el cursor.
export function Team({ personas, label, photo }: { personas: Persona[]; label: string; photo: string }) {
  const n = personas.length;
  const semilla = useSyncExternalStore(sinSuscripcion, () => SEMILLA, () => 0);
  const inicial = useMemo(() => barajar(n, semilla), [n, semilla]);
  const [propio, setPropio] = useState<number[] | null>(null); // orden de las rondas siguientes
  const orden = propio ?? inicial;
  const [pos, setPos] = useState(0);
  const actual = orden[pos];
  const [pausa, setPausa] = useState(false);
  const quieto = useSyncExternalStore(subRM, () => matchMedia(RM).matches, () => false);

  useEffect(() => {
    if (pausa || quieto) return;
    const t = setTimeout(() => {
      if (pos + 1 < n) return setPos(pos + 1);
      setPropio(barajar(n, Math.floor(Math.random() * 2 ** 31) + 1, actual)); // nueva ronda, nuevo orden
      setPos(0);
    }, INTERVALO);
    return () => clearTimeout(t);
  }, [pos, actual, n, pausa, quieto]);

  const p = personas[actual];
  return (
    <div className="team" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
      <div className="team-feature" key={actual} aria-live="polite">
        <Image src={p.foto} alt={`${photo} ${p.nombre}`} width={480} height={480} sizes="(max-width: 760px) 100vw, 440px" preload={pos === 0} />
        <div className="body">
          <span className="eyebrow">{label} · {String(pos + 1).padStart(2, "0")} / {String(personas.length).padStart(2, "0")}</span>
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
            onClick={() => { setPropio(orden); setPos(orden.indexOf(i)); }}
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
