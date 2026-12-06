import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content, hasLocale } from "../../content";
import { proyectos } from "../../proyectos/data";
import { SiteFooter, SiteHeader } from "../../site-chrome";
import { colaboradores, getColaborador } from "../data";

type PageParams = { lang: string; slug: string };

// Las fichas declaradas en data.ts se prerenderizan; cualquier otro slug da 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return colaboradores.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};

  const p = getColaborador(slug);
  if (!p) return {};

  const t = content[lang];
  const description = p.bio?.[lang] ?? `${p.nombre} — ${t.collaborators[p.rol]}. ${t.collaborators.lead}`;

  return {
    title: `${p.nombre} · UIAP`,
    description,
    alternates: {
      canonical: `/${lang}/colaboradores/${p.slug}`,
      languages: {
        es: `/es/colaboradores/${p.slug}`,
        en: `/en/colaboradores/${p.slug}`,
      },
    },
  };
}

export default async function ColaboradorPage({ params }: { params: Promise<PageParams> }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const p = getColaborador(slug);
  if (!p) notFound();

  const t = content[lang];
  const otro = lang === "es" ? "en" : "es";
  const proyectosDe = proyectos.filter((proyecto) => proyecto.colaboradores.includes(p.slug));

  return (
    <>
      <SiteHeader lang={lang} altHref={`/${otro}/colaboradores/${p.slug}`} />

      <main className="profile">
        <div className="wrap">
          <Link className="back" href={`/${lang}#colaboradores`}>
            ← {t.collaborators.backToTeam}
          </Link>

          <article className="profile-card">
            <Image
              src={p.foto}
              alt={`${t.professors.photo} ${p.nombre}`}
              width={480}
              height={480}
              sizes="(max-width: 900px) 100vw, 440px"
              preload
            />

            <div className="profile-body">
              <span className="eyebrow">{t.collaborators.title}</span>
              <h1>{p.nombre}</h1>
              <span className={p.rol === "trainee" ? "chip trainee" : "chip"}>{t.collaborators[p.rol]}</span>

              {(p.sitio || p.correo || p.enlaces?.length) && (
                <div className="profile-links">
                  {p.sitio && (
                    <a href={p.sitio} target="_blank" rel="noopener noreferrer">
                      {t.collaborators.personalSite} ↗
                    </a>
                  )}
                  {p.correo && <a href={`mailto:${p.correo}`}>{p.correo}</a>}
                  {p.enlaces?.map((e) => (
                    <a key={e.href} href={e.href} target="_blank" rel="noopener noreferrer">
                      {e.label} ↗
                    </a>
                  ))}
                </div>
              )}

              {p.bio?.[lang] && (
                <section className="profile-section">
                  <h2>{t.collaborators.bio}</h2>
                  <p>{p.bio[lang]}</p>
                </section>
              )}

              {p.areas?.[lang]?.length ? (
                <section className="profile-section">
                  <h2>{t.collaborators.areas}</h2>
                  <ul className="profile-list">
                    {p.areas[lang].map((area) => <li key={area}>{area}</li>)}
                  </ul>
                </section>
              ) : null}
            </div>
          </article>

          {proyectosDe.length > 0 && (
            <section className="profile-projects">
              <h2>{t.projects.onProfile}</h2>
              <div className="project-grid">
                {proyectosDe.map((proyecto) => (
                  <Link key={proyecto.slug} className="card project-card" href={`/${lang}/proyectos/${proyecto.slug}`}>
                    <span className="eyebrow">{t.projects.eyebrow}</span>
                    <h3>{proyecto.nombre}</h3>
                    <p>{proyecto.resumen[lang]}</p>
                    {proyecto.estado && <span className="chip">{proyecto.estado[lang]}</span>}
                    <span className="project-link">{t.projects.viewProject} →</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}
