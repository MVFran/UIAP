import Image from "next/image";
import { content, type Locale } from "./content";
import { ThemeToggle } from "./theme-toggle";

export function Simbolo({ alt, className, preload }: { alt: string; className?: string; preload?: boolean }) {
  return (
    <>
      <Image className={`only-dark ${className ?? ""}`} src="/marca/svg/uiap-simbolo-negativo.svg" alt={alt} width={200} height={200} preload={preload} />
      <Image className={`only-light ${className ?? ""}`} src="/marca/svg/uiap-simbolo-color.svg" alt={alt} width={200} height={200} preload={preload} />
    </>
  );
}

type SiteHeaderProps = {
  lang: Locale;
  altHref: string;
  home?: boolean;
};

export function SiteHeader({ lang, altHref, home = false }: SiteHeaderProps) {
  const t = content[lang];
  const otro = lang === "es" ? "en" : "es";
  const base = home ? "" : `/${lang}`;

  return (
    <header className="bar">
      <div className="wrap">
        <a href={home ? "#" : `/${lang}`} className="brand wm" aria-label={t.nav.home}>
          <Simbolo alt="" />
          <span>U<b>IA</b>P</span>
        </a>
        <nav>
          <a href={`${base}#acerca`}>{t.nav.about}</a>
          <a href={`${base}#profesores`}>{t.nav.professors}</a>
          <a href={`${base}#colaboradores`}>{t.nav.collaborators}</a>
          <a href={`${base}#marca`}>{t.nav.brand}</a>
        </nav>
        <div className="tools">
          {/* <a> y no <Link>: la carga completa vuelve a correr el script del tema; con <Link> React reemplaza <html> y pierde data-theme */}
          <a className="icon-btn lang" href={altHref} hrefLang={otro} lang={otro}>{otro.toUpperCase()}</a>
          <ThemeToggle label={t.nav.theme} />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Locale }) {
  const t = content[lang];
  return (
    <footer>
      <div className="wrap">
        <span className="wm" style={{ fontSize: "1.25rem" }}>U<b>IA</b>P</span>
        <span>{t.footer}</span>
      </div>
    </footer>
  );
}
