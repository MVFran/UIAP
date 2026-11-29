import Image from "next/image";
import simbolo from "@/public/simbolo-negativo.svg";
import fotoDiaz from "@/public/equipo/jesus-alberto-diaz-cruz.jpg";
import fotoBarrientos from "@/public/equipo/jair-barrientos.jpg";

const pilares = [
  {
    titulo: "Análisis de datos",
    texto: "Estadística, morfometría y visualización de colecciones y mediciones.",
    ej: "p. ej. morfometría geométrica con landmarks 3D",
    icono: <><path d="M4 20V4M4 20h16" /><rect x="7" y="12" width="3" height="5" /><rect x="12" y="8" width="3" height="9" /><rect x="17" y="5" width="3" height="12" /></>,
  },
  {
    titulo: "Aumentación de datos",
    texto: "Ampliar conjuntos pequeños de especímenes sin perder validez biológica.",
    ej: "p. ej. PaleoVoxPy: aumentación 3D por vóxeles",
    icono: <><rect x="3" y="3" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /><path d="M13 7h4v4M11 17H7v-4" /></>,
  },
  {
    titulo: "Machine learning",
    texto: "Clasificación, agrupamiento y modelos predictivos sobre rasgos fósiles.",
    ej: "p. ej. clasificación de taxones a partir de caracteres",
    icono: <><path d="M4 18 10 8l4 6 6-10" /><circle cx="4" cy="18" r="1.5" /><circle cx="10" cy="8" r="1.5" /><circle cx="14" cy="14" r="1.5" /><circle cx="20" cy="4" r="1.5" /></>,
  },
  {
    titulo: "Deep learning",
    texto: "Redes neuronales para imágenes, tomografías y nubes de puntos.",
    ej: "p. ej. segmentación de micro-CT de fósiles en matriz",
    icono: <><circle cx="5" cy="6" r="1.6" /><circle cx="5" cy="12" r="1.6" /><circle cx="5" cy="18" r="1.6" /><circle cx="12" cy="9" r="1.6" /><circle cx="12" cy="15" r="1.6" /><circle cx="19" cy="12" r="1.6" /><path d="M6.5 6.5 10.5 9M6.5 12l4-3M6.5 12l4 3M6.5 17.5l4-2.5M13.5 9.5 17.5 12M13.5 14.5l4-2.5" /></>,
  },
];

// Datos de los perfiles públicos del Instituto de Geología (consultados 2026-11-29).
const profesores = [
  {
    nombre: "Dr. Jesús Alberto Díaz Cruz",
    puesto: "Investigador Asociado C · Departamento de Paleontología",
    foto: fotoDiaz,
    lineas: [
      "Paleontología cuantitativa y paleobiología del registro fósil mexicano",
      "Evolución morfológica en tiempo profundo",
      "Tasas de especiación, extinción y diversificación",
      "Aplicaciones informáticas para estudios evolutivos",
      "Patrones biogeográficos a lo largo de la historia de la Tierra",
    ],
    perfil: "https://www.geologia.unam.mx/comunidad-igl/jesus-alberto-diaz-cruz",
    correo: "vertebrata.j@geologia.unam.mx",
  },
  {
    nombre: "Dr. Jair Israel Barrientos Lara",
    puesto: "Investigador Asociado C · Departamento de Paleontología",
    foto: fotoBarrientos,
    lineas: ["Paleoherpetología", "Morfología evolutiva", "Ecomorfología y biomecánica"],
    perfil: "https://www.geologia.unam.mx/comunidad-igl/jair-barrientos",
    correo: "jair@geologia.unam.mx",
  },
];

const colaboradores = [
  { nombre: "Alan Gabriel Amaro Colin", rol: "Desarrollador principal", sitio: "https://amarox.dev" },
  { nombre: "Angel Angeles Cortes", rol: "Desarrollador principal" },
  { nombre: "Francisco", rol: "Desarrollador principal" },
  { nombre: "Kevin Isaac", rol: "Desarrollador principal" },
  { nombre: "Admin Zaid Ibañez", rol: "Desarrollador en formación", trainee: true },
];

const iniciales = (n: string) => n.split(" ").slice(0, 2).map((p) => p[0]).join("");

function Encabezado({ num, titulo, children }: { num: string; titulo: string; children: React.ReactNode }) {
  return (
    <div className="ch-head">
      <div className="ch-num">{num}</div>
      <div>
        <h2>{titulo}</h2>
        <p className="lead">{children}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a href="#" className="brand wm" aria-label="UIAP, inicio">
            <Image src={simbolo} alt="" />
            <span>U<b>IA</b>P</span>
          </a>
          <nav>
            <a href="#acerca">Acerca de</a>
            <a href="#profesores">Profesores</a>
            <a href="#colaboradores">Colaboradores</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero steel">
          <div className="wrap">
            <div>
              <p className="eyebrow">Paleontología computacional</p>
              <h1 className="wm">U<b>IA</b>P</h1>
              <p className="name">Unidad de Inteligencia Artificial en Paleontología</p>
              <p className="tag">Del estrato al tensor.</p>
              <a className="btn" href="#acerca">Conoce la unidad</a>
            </div>
            <Image className="mark" src={simbolo} alt="Símbolo UIAP: trilobite de datos" preload />
          </div>
        </section>

        <section className="ch" id="acerca">
          <div className="wrap">
            <Encabezado num="01" titulo="Acerca de la UIAP">
              La UIAP reúne en un solo lugar las herramientas de inteligencia artificial que la paleontología
              necesita: del análisis de datos al aprendizaje profundo, aplicadas a fósiles reales y a preguntas
              científicas concretas.
            </Encabezado>
            <div className="grid g2" style={{ marginBottom: "1.25rem" }}>
              <div className="card">
                <span className="eyebrow">Misión</span>
                <h3>Convertir el registro fósil en datos que se pueden analizar, compartir y reproducir.</h3>
                <p>Desarrollamos métodos y software abierto de IA para la investigación paleontológica con la comunidad científica.</p>
              </div>
              <div className="card">
                <span className="eyebrow">Visión</span>
                <h3>Ser el referente latinoamericano en paleontología computacional.</h3>
                <p>Formamos estudiantes que dominan tanto el afloramiento como el código, y publicamos herramientas que cualquier laboratorio pueda usar.</p>
              </div>
            </div>
            <div className="grid g4">
              {pilares.map((p) => (
                <div className="card pillar" key={p.titulo}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">
                    {p.icono}
                  </svg>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                  <p className="ex">{p.ej}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ch" id="profesores">
          <div className="wrap">
            <Encabezado num="02" titulo="Profesores">
              Investigadores del Departamento de Paleontología del Instituto de Geología que dirigen la unidad.
            </Encabezado>
            <div className="grid g2">
              {profesores.map((p) => (
                <article className="card prof" key={p.nombre}>
                  <Image src={p.foto} alt={`Fotografía de ${p.nombre}`} width={120} height={120} />
                  <div className="grid" style={{ gap: ".75rem" }}>
                    <h3>{p.nombre}</h3>
                    <span className="role">{p.puesto}</span>
                    <ul>{p.lineas.map((l) => <li key={l}>{l}</li>)}</ul>
                    <div className="links">
                      <a href={p.perfil} target="_blank" rel="noopener noreferrer">Perfil institucional ↗</a>
                      <a href={`mailto:${p.correo}`}>{p.correo}</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ch" id="colaboradores">
          <div className="wrap">
            <Encabezado num="03" titulo="Colaboradores">
              El equipo que construye el software de la unidad, como PaleoVoxPy.
            </Encabezado>
            <div className="grid g3">
              {colaboradores.map((c) => (
                <div className="card person" key={c.nombre}>
                  <span className="avatar" aria-hidden="true">{iniciales(c.nombre)}</span>
                  <h3>{c.nombre}</h3>
                  <span className={c.trainee ? "chip trainee" : "chip"}>{c.rol}</span>
                  {c.sitio && <a href={c.sitio} target="_blank" rel="noopener noreferrer">{c.sitio.replace("https://", "")} ↗</a>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span className="wm" style={{ fontSize: "1.25rem" }}>U<b>IA</b>P</span>
          <span>Unidad de Inteligencia Artificial en Paleontología · Del estrato al tensor</span>
        </div>
      </footer>
    </>
  );
}
