import Image from "next/image";
import { previewSource, type ImageAsset, type Locale, type Project } from "@/lib/projects";
import { pathFor, strings, thesis, visibleProjects } from "@/lib/site";
import { Arrow, CvLink, Footer, Header } from "./layout";
import { ProjectIndex } from "./project-index";

function Screenshot({ image, locale, priority = false, thumbnail = false }: {
  image: ImageAsset; locale: Locale; priority?: boolean; thumbnail?: boolean;
}) {
  const shot = (
    <Image
      src={thumbnail && image.responsive ? previewSource(image.src, 128) : image.src}
      alt={image.alt[locale]}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      data-source="client"
      data-subject={image.alt[locale]}
    />
  );
  if (!image.responsive || thumbnail) return shot;
  return (
    <picture>
      <source media="(max-width: 680px)" srcSet={previewSource(image.src, 640)} />
      <source media="(max-width: 900px)" srcSet={previewSource(image.src, 800)} />
      <source srcSet={previewSource(image.src, 1080)} />
      {shot}
    </picture>
  );
}

function ProjectVisual({ project, locale, priority = false }: { project: Project; locale: Locale; priority?: boolean }) {
  if (!project.cover) return null;
  return (
    <div className={`publication-image visual-${project.appearance}${project.mobile ? " has-mobile" : ""}`} data-visual>
      <div className="publication-screen"><Screenshot image={project.cover} locale={locale} priority={priority} /></div>
      {project.mobile && <div className="publication-screen mobile-screen"><Screenshot image={project.mobile} locale={locale} /></div>}
    </div>
  );
}

export function Home({ locale }: { locale: Locale }) {
  const t = strings[locale];
  const entries = visibleProjects.map((project, index) => {
    const href = pathFor(locale, project.slug);
    const copy = project.copy[locale];
    return {
      slug: project.slug,
      link: (
        <a className="index-link" href={href}>
          <div className="index-link-copy">
            <span className="index-name">{project.name}</span>
            <span className="index-category">{copy.category}</span>
          </div>
          {project.cover && <span className="index-thumbnail"><Screenshot image={project.cover} locale={locale} thumbnail /></span>}
          <span className="index-arrow"><Arrow /></span>
        </a>
      ),
      preview: (
        <article className="preview-article">
          <div className="preview-heading">
            <div>
              <h3>{project.name}</h3>
              <p>{copy.summary}</p>
            </div>
            <a className="story-link" href={href}>{t.caseStudy}<Arrow /></a>
          </div>
          {project.cover ? <ProjectVisual project={project} locale={locale} priority={index === 0} /> : (
            <div className="roles-preview">
              {project.roles && (
                <>
                  <h4>{t.roles}</h4>
                  <ul>{project.roles[locale].map((role) => <li key={role}>{role}</li>)}</ul>
                </>
              )}
              <p>{t.mediaPending}</p>
            </div>
          )}
        </article>
      ),
    };
  });

  return (
    <>
      <Header locale={locale} />
      <main id="content" tabIndex={-1}>
        <section className="hero journal-hero" data-enter data-hero="split">
          <div className="wrap">
            <div className="masthead">
              <div>
                <p className="label hero__kicker">{t.role}</p>
                <h1 data-enter-whole>Emma <em>Cannavò</em></h1>
              </div>
              <div className="masthead-copy">
                <p className="hero__lead">{t.intro}</p>
                <div className="masthead-actions">
                  <a className="story-link" href={`#${t.workId}`}>{t.explore}<Arrow direction="down" /></a>
                  <CvLink locale={locale} button />
                </div>
              </div>
            </div>
            <ProjectIndex entries={entries} title={t.work} id={t.workId} />
          </div>
        </section>
        <section className="journal-profile" id={t.aboutId}>
          <div className="wrap profile-grid">
            <div>
              <h2 className="label">{t.about}</h2>
              <p className="profile-statement mo-wh__text" data-moment="word-highlight">{t.statement}</p>
            </div>
            <div className="profile-details">
              <div>
                <h3>{t.aboutTitle}</h3>
                <p>{t.education}</p>
              </div>
              <div id="tesi">
                <h3>{t.thesis}</h3>
                <p>{t.research}</p>
                {thesis && <a className="story-link" href={thesis} download>{t.thesisPdf}<Arrow direction="down" /></a>}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function CaseStudy({ locale, project }: { locale: Locale; project: Project }) {
  const t = strings[locale];
  const copy = project.copy[locale];
  const index = visibleProjects.findIndex(({ slug }) => slug === project.slug);
  const following = visibleProjects.length > 1 ? visibleProjects[(index + 1) % visibleProjects.length] : undefined;
  const gallery = project.gallery ?? [];
  const home = pathFor(locale);
  const chapters = [
    { id: "problem", title: t.problem, text: copy.problem },
    { id: "contribution", title: t.contribution, text: copy.contribution },
    { id: "decision", title: t.decision, text: copy.decision },
  ];

  return (
    <>
      <Header locale={locale} slug={project.slug} />
      <main id="content" tabIndex={-1}>
        <section className="hero journal-case" data-enter data-hero="split">
          <div className="wrap">
            <a className="story-link case-back" href={`${home}#${t.workId}`}><Arrow direction="back" />{t.allWork}</a>
            <div className="case-heading">
              <div>
                <p className="label hero__kicker">{copy.category}</p>
                <h1 data-enter-whole>{project.name}</h1>
              </div>
              <p className="hero__lead">{copy.summary}</p>
            </div>
            {(project.stack || project.date) && (
              <div className="case-meta">
                {project.stack && <ul aria-label="Stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>}
                {project.date && <p>{project.date[locale]}</p>}
              </div>
            )}
            {project.cover && (
              <div data-enter-media>
                <a className="case-cover" href={project.cover.src} aria-label={`${t.open} · ${project.cover.alt[locale]}`}>
                  <ProjectVisual project={project} locale={locale} priority />
                </a>
              </div>
            )}
          </div>
        </section>
        <div className="wrap article-layout">
          <nav className="article-nav" aria-label={t.onThisPage}>
            <p className="label">{t.onThisPage}</p>
            <ul>
              {chapters.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
              <li><a href="#workflow">{t.workflow}</a></li>
            </ul>
          </nav>
          <div className="article-content">
            {chapters.map(({ id, title, text }) => (
              <section key={id} id={id}>
                <h2>{title}</h2>
                <p data-moment={id === "problem" ? "word-highlight" : undefined} className={id === "problem" ? "mo-wh__text" : undefined}>{text}</p>
              </section>
            ))}
            <section id="workflow">
              <h2>{t.workflow}</h2>
              <p>{copy.workflow}</p>
              {project.demo && (
                <video
                  className="demo-video"
                  controls
                  playsInline
                  preload="none"
                  poster={project.demo.poster.src}
                  width={project.demo.poster.width}
                  height={project.demo.poster.height}
                  aria-label={project.demo.description[locale]}
                >
                  <source src={project.demo.src} type="video/mp4" />
                  {project.demo.captions && <track kind="captions" default src={project.demo.captions[locale]} srcLang={locale} label={locale === "it" ? "Italiano" : "English"} />}
                </video>
              )}
              {gallery.length > 0 && (
                <div className="case-gallery" aria-label={t.gallery}>
                  {gallery.map((image) => (
                    <a key={image.src} href={image.src} className="gallery-image" aria-label={`${t.open} · ${image.alt[locale]}`}>
                      <Screenshot image={image} locale={locale} />
                    </a>
                  ))}
                </div>
              )}
              {!project.cover && <p className="media-note">{t.mediaPending}</p>}
              {(project.url || project.thesis) && (
                <div className="case-links">
                  {project.url && <a className="story-link" href={project.url}>{t.visit}<Arrow /></a>}
                  {project.thesis && <a className="story-link" href={`${home}#tesi`}>{t.thesisLink}<Arrow /></a>}
                </div>
              )}
            </section>
          </div>
        </div>
        {following && (
          <section className="next-project">
            <div className="wrap">
              <h2 className="label">{t.next}</h2>
              <a href={pathFor(locale, following.slug)}>{following.name}<Arrow /></a>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
