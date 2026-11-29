import Image from "next/image";
import { notFound } from "next/navigation";
import { content, hasLocale } from "./content";
import { ThemeToggle } from "./theme-toggle";
import fotoDiaz from "@/public/equipo/jesus-alberto-diaz-cruz.jpg";
import fotoBarrientos from "@/public/equipo/jair-barrientos.jpg";
import fotoAlan from "@/public/equipo/alan-amaro.webp";
import fotoAngel from "@/public/equipo/angel-angeles.webp";
import fotoFrancisco from "@/public/equipo/francisco.webp";
import fotoKevin from "@/public/equipo/kevin-isaac.webp";
import fotoAdmin from "@/public/equipo/admin-zaid.webp";

const iconos = [
  <><path d="M4 20V4M4 20h16" /><rect x="7" y="12" width="3" height="5" /><rect x="12" y="8" width="3" height="9" /><rect x="17" y="5" width="3" height="12" /></>,
  <><rect x="3" y="3" width="8" height="8" /><rect x="13" y="13" width="8" height="8" /><path d="M13 7h4v4M11 17H7v-4" /></>,
  <><path d="M4 18 10 8l4 6 6-10" /><circle cx="4" cy="18" r="1.5" /><circle cx="10" cy="8" r="1.5" /><circle cx="14" cy="14" r="1.5" /><circle cx="20" cy="4" r="1.5" /></>,
  <><circle cx="5" cy="6" r="1.6" /><circle cx="5" cy="12" r="1.6" /><circle cx="5" cy="18" r="1.6" /><circle cx="12" cy="9" r="1.6" /><circle cx="12" cy="15" r="1.6" /><circle cx="19" cy="12" r="1.6" /><path d="M6.5 6.5 10.5 9M6.5 12l4-3M6.5 12l4 3M6.5 17.5l4-2.5M13.5 9.5 17.5 12M13.5 14.5l4-2.5" /></>,
];

const profesores = [
  { nombre: "Dr. Jesús Alberto Díaz Cruz", foto: fotoDiaz, perfil: "https://www.geologia.unam.mx/comunidad-igl/jesus-alberto-diaz-cruz", correo: "vertebrata.j@geologia.unam.mx" },
  { nombre: "Dr. Jair Israel Barrientos Lara", foto: fotoBarrientos, perfil: "https://www.geologia.unam.mx/comunidad-igl/jair-barrientos", correo: "jair@geologia.unam.mx" },
];

const colaboradores = [
  { nombre: "Alan Gabriel Amaro Colin", foto: fotoAlan, sitio: "https://amarox.dev" },
  { nombre: "Angel Angeles Cortes", foto: fotoAngel },
  { nombre: "Francisco", foto: fotoFrancisco },
  { nombre: "Kevin Isaac", foto: fotoKevin },
  { nombre: "Admin Zaid Ibañez", foto: fotoAdmin, trainee: true },
];

// Fondo de cada versión del símbolo, como en el manual.
const simbolos = [
  { v: "color", bg: "#F5F5F5" },
  { v: "negativo", bg: "#151617" },
  { v: "una-tinta-carbon", bg: "#FFFFFF" },
  { v: "una-tinta-blanco", bg: "#876DE0" },
  { v: "una-tinta-lavanda", bg: "#191A1C" },
] as const;

const imagotipos = [
  { forma: "h", fondo: "light", archivo: "horizontal-fondo-claro", bg: "#F5F5F5" },
  { forma: "h", fondo: "dark", archivo: "horizontal-fondo-oscuro", bg: "#151617" },
  { forma: "v", fondo: "light", archivo: "vertical-fondo-claro", bg: "#F5F5F5" },
  { forma: "v", fondo: "dark", archivo: "vertical-fondo-oscuro", bg: "#151617" },
] as const;

const colores = [
  { nombre: "Negro Carbón", hex: "#2B2C2F", rgb: "43 · 44 · 47", fg: "#F5F5F5" },
  { nombre: "Lavanda", hex: "#B4A5E6", rgb: "180 · 165 · 230", fg: "#191A1C" },
  { nombre: "Lavanda profundo", hex: "#876DE0", rgb: "135 · 109 · 224", fg: "#191A1C" },
  { nombre: "Naranja Butano", hex: "#FF8A1F", rgb: "255 · 138 · 31", fg: "#191A1C" },
];
const fuentes = ["var(--f-display)", "var(--f-body)", "var(--f-mono)"];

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

function Simbolo({ alt, className, preload }: { alt: string; className?: string; preload?: boolean }) {
  return (
    <>
      <Image className={`only-dark ${className ?? ""}`} src="/marca/svg/uiap-simbolo-negativo.svg" alt={alt} width={200} height={200} preload={preload} />
      <Image className={`only-light ${className ?? ""}`} src="/marca/svg/uiap-simbolo-color.svg" alt={alt} width={200} height={200} preload={preload} />
    </>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = content[lang];
  const otro = lang === "es" ? "en" : "es";

  return (
    <>
      <header className="bar">
        <div className="wrap">
          <a href="#" className="brand wm" aria-label={t.nav.home}>
            <Simbolo alt="" />
            <span>U<b>IA</b>P</span>
          </a>
          <nav>
            <a href="#acerca">{t.nav.about}</a>
            <a href="#profesores">{t.nav.professors}</a>
            <a href="#colaboradores">{t.nav.collaborators}</a>
            <a href="#marca">{t.nav.brand}</a>
          </nav>
          <div className="tools">
            {/* <a> y no <Link>: la carga completa vuelve a correr el script del tema; con <Link> React reemplaza <html> y pierde data-theme */}
            <a className="icon-btn lang" href={`/${otro}`} hrefLang={otro} lang={otro}>{otro.toUpperCase()}</a>
            <ThemeToggle label={t.nav.theme} />
          </div>
        </div>
      </header>

      <main>
        <section className="hero steel">
          <div className="wrap">
            <div>
              <p className="eyebrow">{t.hero.eyebrow}</p>
              <h1 className="wm">U<b>IA</b>P</h1>
              <p className="name">{t.hero.name}</p>
              <p className="tag">{t.hero.tag}</p>
              <a className="btn" href="#acerca">{t.hero.cta}</a>
            </div>
            <div className="mark"><Simbolo alt={t.hero.alt} preload /></div>
          </div>
        </section>

        <section className="ch" id="acerca">
          <div className="wrap">
            <Encabezado num="01" titulo={t.about.title}>{t.about.lead}</Encabezado>
            <div className="grid g2" style={{ marginBottom: "1.25rem" }}>
              {[t.about.mission, t.about.vision].map(([k, h, p]) => (
                <div className="card" key={k}>
                  <span className="eyebrow">{k}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <div className="grid g4">
              {t.about.pillars.map(([titulo, texto, ej], i) => (
                <div className="card pillar" key={titulo}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" aria-hidden="true">{iconos[i]}</svg>
                  <h3>{titulo}</h3>
                  <p>{texto}</p>
                  <p className="ex">{ej}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ch" id="profesores">
          <div className="wrap">
            <Encabezado num="02" titulo={t.professors.title}>{t.professors.lead}</Encabezado>
            <div className="grid g2">
              {profesores.map((p, i) => (
                <article className="card prof" key={p.nombre}>
                  <Image src={p.foto} alt={`${t.professors.photo} ${p.nombre}`} width={120} height={120} />
                  <div className="grid" style={{ gap: ".75rem" }}>
                    <h3>{p.nombre}</h3>
                    <span className="role">{t.professors.position}</span>
                    <ul>{t.professors.lines[i].map((l) => <li key={l}>{l}</li>)}</ul>
                    <div className="links">
                      <a href={p.perfil} target="_blank" rel="noopener noreferrer">{t.professors.profile}</a>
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
            <Encabezado num="03" titulo={t.collaborators.title}>{t.collaborators.lead}</Encabezado>
            <div className="grid g3">
              {colaboradores.map((c) => (
                <div className="card person" key={c.nombre}>
                  <Image className="portrait" src={c.foto} alt={`${t.professors.photo} ${c.nombre}`} width={480} height={480} sizes="(max-width: 560px) 100vw, 360px" />
                  <h3>{c.nombre}</h3>
                  <span className={c.trainee ? "chip trainee" : "chip"}>{c.trainee ? t.collaborators.trainee : t.collaborators.lead_dev}</span>
                  {c.sitio && <a href={c.sitio} target="_blank" rel="noopener noreferrer">{c.sitio.replace("https://", "")} ↗</a>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ch" id="marca">
          <div className="wrap">
            <Encabezado num="04" titulo={t.brand.title}>{t.brand.lead}</Encabezado>
            <div className="actions">
              <a className="btn" href="/marca/uiap-marca.zip" download>{t.brand.kit}</a>
              <a className="btn ghost" href="/marca/manual/index.html" target="_blank" rel="noopener">{t.brand.manual} ↗</a>
            </div>

            <h3 className="sub">{t.brand.symbols}</h3>
            <div className="grid g5">
              {simbolos.map(({ v, bg }) => (
                <figure className="asset" key={v}>
                  <div className="prev" style={{ background: bg }}>
                    <Image src={`/marca/svg/uiap-simbolo-${v}.svg`} alt="" width={200} height={200} />
                  </div>
                  <figcaption>
                    {t.brand.versions[v]}
                    <span className="dl">
                      <a href={`/marca/svg/uiap-simbolo-${v}.svg`} download>SVG</a>
                      <a href={`/marca/png/uiap-simbolo-${v}.png`} download>PNG</a>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <h3 className="sub">{t.brand.lockups}</h3>
            <div className="grid lockups">
              {imagotipos.map(({ forma, fondo, archivo, bg }) => (
                <figure className={`asset ${forma}`} key={archivo}>
                  <div className="prev" style={{ background: bg }}>
                    <Image src={`/marca/png/uiap-imagotipo-${archivo}.png`} alt="" width={forma === "h" ? 1320 : 1000} height={forma === "h" ? 480 : 1000} />
                  </div>
                  <figcaption>
                    {t.brand.lockupNames[forma]} · {t.brand.lockupNames[fondo]}
                    <span className="dl"><a href={`/marca/png/uiap-imagotipo-${archivo}.png`} download>PNG</a></span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <h3 className="sub">{t.brand.colors}</h3>
            <div className="grid g4">
              {colores.map((c, i) => (
                <div className="swatch" key={c.hex}>
                  <div className="chipc" style={{ background: c.hex, color: c.fg }}>{c.hex}</div>
                  <div className="info">
                    <strong>{c.nombre}</strong>
                    <span>{t.brand.roles[i]}</span>
                    <code>RGB {c.rgb}</code>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="sub">{t.brand.type}</h3>
            <div className="grid g3">
              {t.brand.fonts.map(([nombre, uso], i) => (
                <a className="card font" key={nombre} href={`https://fonts.google.com/specimen/${nombre.replaceAll(" ", "+")}`} target="_blank" rel="noopener noreferrer">
                  <span className="sample" style={{ fontFamily: fuentes[i] }}>Aa</span>
                  <h3>{nombre} ↗</h3>
                  <p>{uso}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span className="wm" style={{ fontSize: "1.25rem" }}>U<b>IA</b>P</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </>
  );
}
