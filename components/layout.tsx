import type { ReactNode } from "react";
import type { Locale } from "@/lib/projects";
import { contacts, cv, pathFor, strings } from "@/lib/site";
import "@fontsource-variable/red-hat-display/wght.css";
import "@fontsource-variable/red-hat-text/wght.css";
import "./portfolio.css";

const prepareMotion = "document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-type="service" data-radius="soft" data-buttons="solid" data-motion="on" suppressHydrationWarning>
      {/* The App Router root document owns the pre-paint bootstrap. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Start the Taste entrance before first paint. Its timeout also covers a failed script load. */}
        <script dangerouslySetInnerHTML={{ __html: prepareMotion }} />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/assets/motion/motion.css" />
      </head>
      <body>
        {children}
        <script type="module" defer src="/assets/motion/motion.js" />
        <script type="module" defer src="/assets/moments/moments.js" />
      </body>
    </html>
  );
}

export function Arrow({ direction = "up" }: { direction?: "up" | "down" | "back" }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === "up" ? "M6 18 18 6M8 6h10v10" : direction === "down" ? "M12 5v14m-6-6 6 6 6-6" : "M19 12H5m7-7-7 7 7 7"} />
    </svg>
  );
}

export function Header({ locale, slug }: { locale: Locale; slug?: string }) {
  const t = strings[locale];
  const home = pathFor(locale);
  const links = [[t.work, t.workId], [t.about, t.aboutId], [t.contact, t.contactId]];
  return (
    <header className="site-header nav">
      <a className="skip skip-link" href="#content">{t.skip}</a>
        <div className="wrap header-inner">
          <a className="wordmark nav__logo" href={home} aria-label={`Emma Cannavò · ${t.home}`}>
            <span className="mark" aria-hidden="true">ec<span>.</span></span>
            <span className="wordmark-name">Emma Cannavò</span>
          </a>
          <nav aria-label={t.navigation} className="primary-nav nav__links">
            {links.map(([label, id]) => <a key={id} href={`${slug ? home : ""}#${id}`}>{label}</a>)}
          </nav>
          <nav aria-label={t.language} className="languages nav__actions">
            {(["it", "en"] as const).map((lang) => lang === locale
              ? <span key={lang} aria-current="page" lang={lang}>{lang.toUpperCase()}</span>
              : <a key={lang} href={pathFor(lang, slug)} hrefLang={lang} lang={lang} aria-label={lang === "it" ? "Italiano" : "English"}>{lang.toUpperCase()}</a>)}
          </nav>
        </div>
    </header>
  );
}

export function CvLink({ locale, button = false }: { locale: Locale; button?: boolean }) {
  const file = cv[locale];
  return file && (
    <a className={button ? "btn btn-secondary" : "footer-link"} href={file} download>
      {strings[locale].download} <Arrow direction="down" />
    </a>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  const t = strings[locale];
  return (
    <footer id={t.contactId} className="site-footer closing">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <p className="label">{t.contact}</p>
            <h2>{t.contactTitle}</h2>
          </div>
          <div className="footer-links">
            <a className="footer-link" href={contacts.email}>{t.email} <Arrow /></a>
            <CvLink locale={locale} />
            <a className="footer-link" href={contacts.github}>GitHub <Arrow /></a>
            <a className="footer-link" href={contacts.linkedin}>LinkedIn <Arrow /></a>
          </div>
        </div>
        <div className="footer-end"><a href={pathFor(locale)}>Emma Cannavò</a><span>{t.role}</span></div>
      </div>
    </footer>
  );
}
