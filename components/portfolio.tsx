import Image from "next/image";
import { previewSource, type ImageAsset, type Locale, type Project } from "@/lib/projects";
import { pathFor, strings, thesis, visibleProjects } from "@/lib/site";
import { Arrow, CvLink, Footer, Header } from "./layout";

function Screenshot({ image, locale, priority = false, compact = false }: {
  image: ImageAsset; locale: Locale; priority?: boolean; compact?: boolean;
}) {
  const shot = (
    <Image
      src={image.src}
      alt={image.alt[locale]}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      data-source="client"
      data-subject={image.alt[locale]}
    />
  );
  if (!image.responsive) return shot;

  return (
    <picture>
      <source media="(max-width: 680px)" srcSet={previewSource(image.src, 640)} />
      <source media="(max-width: 900px)" srcSet={previewSource(image.src, 800)} />
      <source srcSet={previewSource(image.src, compact ? 800 : 1080)} />
      {shot}
    </picture>
  );
}

function ProjectVisual({ project, locale, image = project.cover, priority = false, compact = false, develop = false }: {
  project: Project; locale: Locale; image?: ImageAsset; priority?: boolean; compact?: boolean; develop?: boolean;
}) {
  if (!image) return null;
  return (
    <div className={`project-visual frame app-frame visual-${project.appearance}${project.mobile ? " has-mobile" : ""}`} data-visual>
      <div className="screen" data-moment={develop ? "picture-develops" : undefined}>
        <Screenshot image={image} locale={locale} priority={priority} compact={compact} />
      </div>
      {project.mobile && <div className="screen mobile-screen"><Screenshot image={project.mobile} locale={locale} compact /></div>}
    </div>
  );
}

function Featured({ project, locale, first }: { project: Project; locale: Locale; first: boolean }) {
  const t = strings[locale];
  const copy = project.copy[locale];
  return (
    <section id={first ? t.workId : undefined} className={`panel featured featured-${project.appearance}`}>
      <div className="wrap">
        {first && <p className="section-label featured-label">{t.selected}</p>}
        <a className="featured-link" href={pathFor(locale, project.slug)}>
          <div className="feature-copy">
            <div>
              <p className="label">{copy.category}</p>
              <h2>{project.name}</h2>
            </div>
            <div>
              <p className="feature-summary">{copy.summary}</p>
              <span className="read-link feature-action">{t.caseStudy} <Arrow /></span>
            </div>
          </div>
          <ProjectVisual project={project} locale={locale} develop={first} />
        </a>
      </div>
    </section>
  );
}

function OtherWork({ locale, projects }: { locale: Locale; projects: Project[] }) {
  if (!projects.length) return null;
  const t = strings[locale];
  return (
    <section className="panel other-work" id={visibleProjects.some((project) => project.featured) ? undefined : t.workId}>
      <div className="wrap">
        <h2>{t.others}</h2>
        <div className="work-grid">
          {projects.map((project) => (
            <article key={project.slug}>
              <a className="work-card card" href={pathFor(locale, project.slug)}>
                {project.cover ? <ProjectVisual project={project} locale={locale} compact /> : project.roles && (
                  <div className="project-roles">
                    <p className="label">{t.roles}</p>
                    <ul>{project.roles[locale].map((role) => <li key={role}>{role}</li>)}</ul>
                  </div>
                )}
                <div className="work-card-body">
                  <h3>{project.name}</h3>
                  <p>{project.copy[locale].summary}</p>
                  <span className="read-link">{t.caseStudy} <Arrow /></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home({ locale }: { locale: Locale }) {
  const t = strings[locale];
  const featured = visibleProjects.filter((project) => project.featured);
  const rest = visibleProjects.filter((project) => !project.featured);
  const lead = featured[0] ?? rest[0];
  return (
    <>
      <Header locale={locale} />
      <main id="content" tabIndex={-1}>
        <section className="panel hero home-hero" data-enter data-hero="editorial">
          <div className="wrap">
            <div className="hero-text">
              <p className="hero-role hero__kicker">{t.role}</p>
              <h1 className="hero-name" data-enter-whole>
                <span>Emma</span>{" "}<span>Cannavò<span className="hero-period">.</span></span>
              </h1>
              <div className={`hero-grid${lead?.cover ? "" : " hero-grid--text"}`}>
                <div className="hero__text">
                  <p className="hero-intro hero__lead">{t.intro}</p>
                  <div className="hero-actions btn-row">
                    {lead && <a className="btn btn-primary btn--primary" href={`#${t.workId}`}>{t.explore}<Arrow direction="down" /></a>}
                    <CvLink locale={locale} button />
                  </div>
                </div>
                {lead?.cover && (
                  <div className="hero-feature hero__media" data-enter-media>
                    <a className="hero-project" href={pathFor(locale, lead.slug)}>
                      <div className="hero-project-label"><span>{lead.name}</span><Arrow /></div>
                      <ProjectVisual project={lead} locale={locale} image={lead.teaser ?? lead.cover} priority />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
        {featured.map((project, index) => <Featured key={project.slug} project={project} locale={locale} first={index === 0} />)}
        <OtherWork locale={locale} projects={rest} />
        <section className="panel profile" id={t.aboutId}>
          <div className="wrap">
            <h2 className="section-label">{t.about}</h2>
            <p className="profile-statement mo-wh__text" data-moment="word-highlight">{t.statement}</p>
            <div className="profile-details">
              <div>
                <h3>{t.aboutTitle}</h3>
                <p>{t.education}</p>
              </div>
              <div id="tesi">
                <h3>{t.thesis}</h3>
                <p>{t.research}</p>
                {thesis && <a className="read-link" href={thesis} download>{t.thesisPdf} <Arrow direction="down" /></a>}
              </div>
            </div>
            <a className="btn btn-secondary btn--secondary profile-contact" href={`#${t.contactId}`}>{t.contact} <Arrow direction="down" /></a>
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
  const projectIndex = visibleProjects.findIndex(({ slug }) => slug === project.slug);
  const following = visibleProjects.length > 1 ? visibleProjects[(projectIndex + 1) % visibleProjects.length] : undefined;
  const gallery = project.gallery ?? [];
  const home = pathFor(locale);
  return (
    <>
      <Header locale={locale} slug={project.slug} />
      <main id="content" tabIndex={-1}>
        <section className="panel hero case-hero" data-enter data-hero="split">
          <div className="wrap case-hero-inner">
            <a className="back-link" href={`${home}#${t.workId}`}><Arrow direction="back" />{t.allWork}</a>
            <div className="case-heading">
              <div>
                <p className="label">{copy.category}</p>
                <h1 data-enter-whole>{project.name}<span>.</span></h1>
              </div>
              <div>
                <p className="hero-intro hero__lead">{copy.summary}</p>
                {project.stack && <p className="stack">{project.stack.join(" / ")}</p>}
                {project.date && <p className="stack">{project.date[locale]}</p>}
              </div>
            </div>
            {project.cover && (
              <div data-enter-media>
                <a className="case-cover" href={project.cover.src} aria-label={`${t.open} · ${project.cover.alt[locale]}`}>
                  <ProjectVisual project={project} locale={locale} priority />
                </a>
              </div>
            )}
          </div>
        </section>
        <section className="panel case-details">
          <div className="wrap">
            <h2 className="section-label">{t.problem}</h2>
            <p className="case-statement mo-wh__text" data-moment="word-highlight">{copy.problem}</p>
            <div className="profile-details">
              <div><h3>{t.contribution}</h3><p>{copy.contribution}</p></div>
              <div><h3>{t.decision}</h3><p>{copy.decision}</p></div>
            </div>
          </div>
        </section>
        <section className="panel case-workflow">
          <div className="wrap">
            <h2>{t.workflow}</h2>
            <p className="workflow-intro">{copy.workflow}</p>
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
            {!project.cover && <p className="workflow-intro">{t.mediaPending}</p>}
            {(project.url || project.thesis || (!project.demo && project.cover)) && (
              <div className="case-links">
                {!project.demo && project.cover && <a className="read-link" href={project.cover.src}>{t.open} <Arrow /></a>}
                {project.url && <a className="read-link" href={project.url}>{t.visit} <Arrow /></a>}
                {project.thesis && <a className="read-link" href={`${home}#tesi`}>{t.thesisLink} <Arrow /></a>}
              </div>
            )}
          </div>
        </section>
        {following && (
          <section className="next-project">
            <div className="wrap">
              <h2 className="section-label">{t.next}</h2>
              <a href={pathFor(locale, following.slug)}>{following.name}<Arrow /></a>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
