import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { previewSource, previewWidths, projects, type ImageAsset, type Locale, type Project } from "./projects";

const isRelease = process.env.PORTFOLIO_MODE === "release";
const origin = process.env.PORTFOLIO_SITE_URL;
const hasFile = (src: string) => existsSync(join(process.cwd(), "public", src));
const hasPdf = (src: string) => hasFile(src) ? src : undefined;

export const cv = {
  it: hasPdf("/documents/emma-cannavo-cv-it.pdf"),
  en: hasPdf("/documents/emma-cannavo-cv-en.pdf"),
};
export const thesis = hasPdf("/documents/emma-cannavo-tesi.pdf");

if (isRelease && (!cv.it || !cv.en || !origin)) {
  throw new Error("Release export requires both CV PDFs and PORTFOLIO_SITE_URL.");
}

function hasImage(image: ImageAsset) {
  return hasFile(image.src)
    && (!image.responsive || previewWidths.every((width) => hasFile(previewSource(image.src, width))));
}

function hasMedia(project: Project) {
  return project.cover && hasImage(project.cover)
    && (!project.cover.responsive || hasFile(previewSource(project.cover.src, 128)))
    && (!project.teaser || hasImage(project.teaser))
    && (!project.mobile || hasImage(project.mobile))
    && (!project.demo || (hasFile(project.demo.src) && hasImage(project.demo.poster)
      && Object.values(project.demo.captions ?? {}).every(hasFile)))
    && (project.gallery ?? []).every(hasImage);
}

export const visibleProjects = isRelease
  ? projects.filter((project) => project.approved && hasMedia(project))
  : projects;
if (isRelease && visibleProjects.length === 0) {
  throw new Error("Release export requires at least one approved case study with complete media.");
}

export const contacts = {
  email: "mailto:emmacannavo@gmail.com",
  github: "https://github.com/EmmaCann",
  linkedin: "https://it.linkedin.com/in/emma-cannav%C3%B2-95b42730b",
};

export function pathFor(locale: Locale, slug?: string) {
  if (locale === "it") return slug ? `/progetti/${slug}/` : "/";
  return slug ? `/en/projects/${slug}/` : "/en/";
}

export const strings = {
  it: {
    skip: "Vai al contenuto", navigation: "Navigazione principale",
    language: "Lingua", work: "Progetti", workId: "progetti",
    about: "Profilo", aboutId: "profilo", contact: "Contatti", contactId: "contatti",
    home: "Home", role: "Full Stack Software Engineer",
    intro: "Mi sono laureata in Ingegneria Informatica a Catania. Come freelance, sviluppo gestionali web e strumenti di studio con IA.",
    explore: "Esplora i progetti", download: "Scarica il CV", selected: "Progetti in evidenza",
    others: "Altri lavori", caseStudy: "Leggi il caso studio", allWork: "Tutti i progetti",
    statement: "Ho studiato due modi di imparare con l’IA: un tutor per lo studio individuale e una conversazione tra pari.",
    aboutTitle: "Ingegneria informatica e IA",
    education: "Mi sono laureata in Ingegneria Informatica all’Università di Catania. Ora sto proseguendo con la laurea magistrale, con specializzazione in intelligenza artificiale.",
    thesis: "Tesi di laurea",
    research: "Nella tesi ho studiato l’uso dell’IA generativa nell’apprendimento e sviluppato due modalità complementari: un tutor che guida lo studio e una conversazione che simula il confronto tra compagni.",
    thesisPdf: "Scarica la tesi", contactTitle: "Parliamo di un progetto",
    email: "Scrivimi un’email",
    problem: "Il problema", contribution: "Il mio contributo", decision: "La scelta tecnica",
    workflow: "Il prodotto in uso", gallery: "Galleria", open: "Apri la schermata",
    visit: "Visita il progetto", thesisLink: "Leggi della tesi", next: "Progetto successivo",
    roles: "Accessi per ruolo", onThisPage: "In questa pagina",
    mediaPending: "Le schermate del progetto saranno disponibili dopo l’approvazione dei materiali.",
  },
  en: {
    skip: "Skip to content", navigation: "Main navigation",
    language: "Language", work: "Projects", workId: "projects",
    about: "About", aboutId: "about", contact: "Contact", contactId: "contact",
    home: "Home", role: "Full Stack Software Engineer",
    intro: "I earned my Computer Engineering degree in Catania. As a freelancer, I build web applications and AI learning tools.",
    explore: "Explore projects", download: "Download CV", selected: "Featured projects",
    others: "Other work", caseStudy: "Read the case study", allWork: "All projects",
    statement: "I studied two ways to learn with AI: a tutor for independent study and a conversation between peers.",
    aboutTitle: "Computer engineering and AI",
    education: "I earned my bachelor’s degree in Computer Engineering at the University of Catania. I’m now pursuing a master’s degree, specialising in artificial intelligence.",
    thesis: "Undergraduate thesis",
    research: "For my thesis I studied generative AI in education and developed two complementary modes: a tutor that guides students through a topic and a conversation that simulates studying with classmates.",
    thesisPdf: "Download the thesis", contactTitle: "Let’s talk about a project",
    email: "Email me",
    problem: "The problem", contribution: "My contribution", decision: "The technical decision",
    workflow: "The product in use", gallery: "Gallery", open: "Open screenshot",
    visit: "Visit the project", thesisLink: "Read about the thesis", next: "Next project",
    roles: "Access by role", onThisPage: "On this page",
    mediaPending: "Project screenshots will be available once the material has been approved.",
  },
} as const;

export function pageMetadata(locale: Locale, project?: Project): Metadata {
  const title = project ? `${project.name} · Emma Cannavò` : `Emma Cannavò · ${strings[locale].role}`;
  const description = project?.copy[locale].summary ?? strings[locale].intro;
  const path = pathFor(locale, project?.slug);
  return {
    ...(origin ? { metadataBase: new URL(origin) } : {}),
    title,
    description,
    icons: { icon: "/icon.png" },
    robots: isRelease ? { index: true, follow: true } : { index: false, follow: false },
    alternates: {
      canonical: path,
      languages: { it: pathFor("it", project?.slug), en: pathFor("en", project?.slug), "x-default": pathFor("it", project?.slug) },
    },
    openGraph: {
      title, description, url: path,
      locale: locale === "it" ? "it_IT" : "en_GB",
      alternateLocale: [locale === "it" ? "en_GB" : "it_IT"],
      type: project ? "article" : "website",
      ...(origin && project?.cover ? { images: [{
        url: project.cover.src,
        width: project.cover.width,
        height: project.cover.height,
        alt: project.cover.alt[locale],
      }] } : {}),
    },
    other: { "page-type": "service", "site-kind": "other" },
  };
}
