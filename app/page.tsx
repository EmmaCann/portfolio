import { ArrowUpRight, Mail, Menu, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { PortfolioDemo } from "@/components/portfolio-demo";
import { MotionCard, Parallax, Reveal, SiteEffects } from "@/components/site-effects";

const projects = [
  {
    number: "01",
    category: "AI learning platform",
    title: "Pepe",
    description: "Piattaforma per studenti universitari che trasforma la preparazione degli esami in un percorso interattivo, con strumenti di studio e funzionalità AI.",
    contribution: "Sviluppo end-to-end in team, dalle interfacce responsive alla logica applicativa e alle integrazioni database.",
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI API", "Vercel"],
    accent: "acid",
    status: "In corso",
  },
  {
    number: "02",
    category: "Management system",
    title: "ITACA",
    description: "Gestionale multi-ruolo per un centro di riabilitazione: appuntamenti, pagamenti, schede paziente e monitoraggio delle attività.",
    contribution: "Progettazione e sviluppo full-stack di flussi distinti per amministratori, staff e pazienti.",
    stack: ["Laravel", "React", "Inertia", "MySQL", "Tailwind"],
    accent: "blue",
    status: "Case study",
  },
  {
    number: "03",
    category: "Accessible AI tutor",
    title: "Studiamo Insieme",
    description: "Tutor AI con percorsi personalizzati, gamification, grafici di performance e una dashboard dedicata ai docenti.",
    contribution: "Progetto realizzato nell'ambito di una borsa di studio della Regione Siciliana, con focus su accessibilità e apprendimento.",
    stack: ["Laravel", "React", "OpenAI API", "Text-to-speech"],
    accent: "coral",
    status: "2024 — 2025",
  },
  {
    number: "04",
    category: "Multi-agent experience",
    title: "Gruppo di Studio",
    description: "Ambiente virtuale in cui tre agenti conversazionali simulano un gruppo di studio tra pari e collaborano con lo studente.",
    contribution: "Esperienza inclusiva con chat condivise, invio immagini, text-to-speech e strumenti dedicati ai docenti.",
    stack: ["Laravel", "React", "Inertia", "OpenAI API"],
    accent: "violet",
    status: "2024 — 2025",
  },
];

const stack = [
  ["Frontend", "React · Next.js · TypeScript · Tailwind CSS · HTML · CSS"],
  ["Backend & Data", "Laravel · Supabase · MySQL · SQL · REST API"],
  ["AI & Integration", "OpenAI API · Multi-agent systems · Text-to-speech"],
  ["Workflow", "Git · GitHub · Vercel · Postman · Figma"],
];

export default function Home() {
  return (
    <main id="top">
      <SiteEffects />
      <header className="site-header page-shell">
        <a className="logo" href="#top" aria-label="Emma Cannavò, home">EC<span>.</span></a>
        <nav aria-label="Navigazione principale">
          <a href="#projects">Progetti</a>
          <a href="#about">Profilo</a>
          <a href="#contact">Contatti</a>
        </nav>
        <a className={`${buttonVariants({ size: "sm" })} header-cta`} href="mailto:emmacannavo@gmail.com">Scrivimi <ArrowUpRight /></a>
        <button className="mobile-menu" aria-label="Apri il menu"><Menu /></button>
      </header>

      <section className="hero page-shell">
        <Badge variant="outline" className="availability"><i /> Disponibile per opportunità e progetti freelance</Badge>
        <h1><span className="hero-line">Software che rende</span><br /><em className="hero-line hero-line-delay">semplice il complesso.</em></h1>
        <div className="hero-lower">
          <div className="terminal-card" aria-hidden="true">
            <div className="terminal-bar"><i /><i /><i /><span>emma@portfolio ~</span></div>
            <code><b>$</b> whoami</code>
            <code>full-stack engineer · problem solver</code>
            <code><b>$</b> current_status</code>
            <code><mark>→</mark> one exam from graduation</code>
            <code><mark>→</mark> shipping real products</code>
          </div>
          <div className="hero-intro">
            <p>Sono <strong>Emma Cannavò</strong>, software engineer full-stack e studentessa di Ingegneria Informatica. Porto prodotti web dall’idea al deploy, con attenzione a chiarezza, accessibilità e impatto reale.</p>
            <div className="hero-actions">
              <a className={buttonVariants()} href="#projects">Esplora i progetti <ArrowUpRight /></a>
              <a className={buttonVariants({ variant: "outline" })} href="#demo">Prova una demo</a>
            </div>
          </div>
        </div>
      </section>

      <Parallax className="tech-strip"><div>REACT <Sparkles /> TYPESCRIPT <Sparkles /> NEXT.JS <Sparkles /> LARAVEL <Sparkles /> AI PRODUCTS <Sparkles /> SUPABASE <Sparkles /></div></Parallax>

      <section className="section page-shell" id="projects">
        <div className="eyebrow">01 / Lavori selezionati</div>
        <Reveal className="section-heading">
          <h2>Progetti che parlano<br />attraverso il codice.</h2>
          <p>Prodotti reali costruiti per risolvere problemi concreti: apprendimento, accessibilità, collaborazione e gestione.</p>
        </Reveal>
        <div className="project-grid">
          {projects.map((project, index) => (
            <MotionCard key={project.title} index={index}>
            <article className="project-card">
              <div className="project-meta"><span>{project.number}</span><span>{project.category}</span><Badge variant="outline">{project.status}</Badge></div>
              <div className={`project-art ${project.accent}`}>
                <div className="browser-mock">
                  <div className="browser-bar"><i /><i /><i /><span /></div>
                  <div className="browser-content"><div className="project-letter">{project.title[0]}</div><div className="mock-lines"><i /><i /><i /><i /></div></div>
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.contribution}</small>
              <div className="tags">{project.stack.map((item) => <Badge variant="secondary" key={item}>{item}</Badge>)}</div>
            </article>
            </MotionCard>
          ))}
        </div>
      </section>

      <section className="demo-section section" id="demo">
        <div className="page-shell demo-grid">
          <Reveal className="demo-copy" direction="left">
            <div className="eyebrow light">02 / Demo interattiva</div>
            <h2>Non solo schermate.<br /><em>Provalo.</em></h2>
            <p>Un prototipo funzionante ispirato ai gestionali che sviluppo: informazioni leggibili, flussi semplici e dati utili al primo sguardo.</p>
            <p className="demo-disclaimer"><Badge>Demo</Badge> Dati e persone sono interamente fittizi.</p>
          </Reveal>
          <Reveal direction="right" delay={0.12}><PortfolioDemo /></Reveal>
        </div>
      </section>

      <section className="section about-section page-shell" id="about">
        <div className="eyebrow">03 / Dietro il codice</div>
        <div className="about-grid">
          <Reveal direction="left"><h2>Curiosa per natura.<br /><em>Ingegnera per scelta.</em></h2><blockquote>“Mi interessa capire come funzionano le cose — e poi renderle migliori.”</blockquote></Reveal>
          <Reveal className="about-copy" direction="right" delay={0.1}><p>Studio Ingegneria Informatica all’Università di Catania e sono a un solo esame dalla laurea. Nel frattempo, il software è già il mio lavoro: collaboro con team e clienti costruendo applicazioni full-stack, dalla prima interfaccia fino al database.</p><p>Mi trovo bene nei problemi che richiedono sia logica sia empatia. È lo stesso approccio che porto dall’insegnamento di matematica, fisica e informatica allo sviluppo di prodotti accessibili.</p><div className="facts"><div><strong>C1</strong><span>English<br />Cambridge</span></div><div><strong>97</strong><span>/100 diploma<br />scientifico</span></div><div><strong>1</strong><span>esame alla<br />laurea</span></div></div></Reveal>
        </div>
      </section>

      <section className="stack-section section">
        <div className="page-shell stack-grid"><Reveal direction="left"><div className="eyebrow light">04 / Toolkit</div><h2>Dal concept<br />al deploy.</h2></Reveal><div className="stack-list">{stack.map(([title, tools], index) => <Reveal key={title} direction="right" delay={index * 0.08}><div><span>0{index + 1}</span><h3>{title}</h3><p>{tools}</p></div></Reveal>)}</div></div>
      </section>

      <footer id="contact">
        <div className="page-shell">
          <div className="eyebrow">Hai un’idea, una posizione aperta o un problema da risolvere?</div>
          <Reveal><h2>Costruiamo qualcosa<br /><em>di utile.</em></h2></Reveal>
          <a className="email-link" href="mailto:emmacannavo@gmail.com">emmacannavo@gmail.com <ArrowUpRight /></a>
          <div className="footer-bottom"><span>© 2026 Emma Cannavò</span><div><a href="https://github.com/EmmaCann" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a><a href="https://linkedin.com/in/emma-cannavò" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a><a href="mailto:emmacannavo@gmail.com"><Mail /> Email</a></div><a href="#top">Torna su ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
