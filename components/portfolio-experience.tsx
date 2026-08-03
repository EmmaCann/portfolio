"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDownRight, ArrowUpRight, BrainCircuit, Code2, Database, Mail, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  { n:"01", title:"Pepe", kind:"AI learning platform", copy:"Un tutor AI che accompagna studenti universitari nella preparazione degli esami attraverso strumenti di studio interattivi.", stack:"NEXT.JS · TYPESCRIPT · SUPABASE · OPENAI", color:"cyan" },
  { n:"02", title:"ITACA", kind:"Healthcare management", copy:"Un ecosistema multi-ruolo per coordinare pazienti, staff, appuntamenti, pagamenti e attività di un centro riabilitativo.", stack:"LARAVEL · REACT · INERTIA · MYSQL", color:"violet" },
  { n:"03", title:"Studiamo Insieme", kind:"Accessible AI tutor", copy:"Percorsi personalizzati, gamification, performance e strumenti accessibili in una piattaforma pensata per studenti e docenti.", stack:"LARAVEL · REACT · OPENAI · TTS", color:"rose" },
  { n:"04", title:"Gruppo di Studio", kind:"Multi-agent learning", copy:"Tre agenti conversazionali simulano un gruppo di studio tra pari, collaborando con lo studente in tempo reale.", stack:"REACT · INERTIA · MULTI-AGENT AI", color:"amber" },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Reveal({children, delay=0, className}:{children:React.ReactNode;delay?:number;className?:string}) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:70,filter:"blur(10px)"}} whileInView={reduced?undefined:{opacity:1,y:0,filter:"blur(0px)"}} viewport={{once:true,amount:.18}} transition={{duration:.9,delay,ease}}>{children}</motion.div>;
}

function MagneticOrb() {
  const x = useMotionValue(0); const y = useMotionValue(0);
  const sx = useSpring(x,{stiffness:80,damping:18}); const sy = useSpring(y,{stiffness:80,damping:18});
  return <div className="orb-stage" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.12);y.set((e.clientY-r.top-r.height/2)*.12)}} onPointerLeave={()=>{x.set(0);y.set(0)}}>
    <motion.div className="hero-orb" style={{x:sx,y:sy}}><div className="orb-core"><Code2/><span>FULL-STACK</span></div><i/><i/><i/></motion.div>
  </div>;
}

export function PortfolioExperience(){
  const heroRef=useRef<HTMLElement>(null); const {scrollYProgress}=useScroll({target:heroRef,offset:["start start","end start"]});
  const heroY=useTransform(scrollYProgress,[0,1],[0,180]); const heroOpacity=useTransform(scrollYProgress,[0,.8],[1,0]);
  const {scrollYProgress:pageProgress}=useScroll(); const progress=useSpring(pageProgress,{stiffness:120,damping:25});
  return <main>
    <motion.div className="progress" style={{scaleX:progress}}/>
    <nav className="nav shell"><a href="#top" className="mark">EMMA<span>°</span></a><div><a href="#work">Work</a><a href="#about">About</a><a href="#lab">Lab</a></div><a className="nav-cta" href="mailto:emmacannavo@gmail.com">Let&apos;s talk <ArrowUpRight/></a></nav>
    <section className="hero shell" id="top" ref={heroRef}>
      <motion.div className="hero-copy" style={{y:heroY,opacity:heroOpacity}}>
        <div className="status"><i/> SOFTWARE ENGINEER · CATANIA / WORLDWIDE</div>
        <h1><motion.span initial={{y:"110%"}} animate={{y:0}} transition={{duration:1,ease}}>I build digital</motion.span><motion.em initial={{y:"110%"}} animate={{y:0}} transition={{duration:1,delay:.12,ease}}>systems that feel</motion.em><motion.span initial={{y:"110%"}} animate={{y:0}} transition={{duration:1,delay:.24,ease}}>effortless.</motion.span></h1>
        <div className="hero-foot"><p>Full-stack engineer, AI product builder e studentessa di Ingegneria Informatica a un esame dalla laurea.</p><a href="#work">Selected work <ArrowDownRight/></a></div>
      </motion.div><MagneticOrb/>
    </section>
    <div className="ticker"><motion.div animate={{x:["0%","-50%"]}} transition={{duration:18,repeat:Infinity,ease:"linear"}}>REACT <b>✦</b> NEXT.JS <b>✦</b> TYPESCRIPT <b>✦</b> LARAVEL <b>✦</b> SUPABASE <b>✦</b> AI PRODUCTS <b>✦</b> REACT <b>✦</b> NEXT.JS <b>✦</b> TYPESCRIPT <b>✦</b> LARAVEL <b>✦</b> SUPABASE <b>✦</b> AI PRODUCTS <b>✦</b></motion.div></div>

    <section className="work shell" id="work"><Reveal><div className="section-head"><span>01 — SELECTED WORK</span><h2>Products with<br/><em>a purpose.</em></h2><p>Dal problema al deploy: progetto esperienze che devono funzionare davvero, non solo apparire bene.</p></div></Reveal>
      <div className="project-list">{projects.map((p,i)=><motion.article className={`project ${p.color}`} key={p.title} initial={{opacity:0,x:i%2?-80:80}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.25}} transition={{duration:.9,ease}} whileHover={{scale:1.015}}>
        <div className="project-num">{p.n}</div><div className="project-copy"><Badge variant="outline">{p.kind}</Badge><h3>{p.title}</h3><p>{p.copy}</p><small>{p.stack}</small></div><div className="project-scene"><div className="scene-window"><div className="scene-bar"><i/><i/><i/></div><div className="scene-ui"><span/><span/><strong>{p.title[0]}</strong><span/><span/></div></div><Sparkles/></div><ArrowUpRight className="project-arrow"/>
      </motion.article>)}</div>
    </section>

    <section className="lab" id="lab"><div className="shell lab-grid"><Reveal><div className="lab-copy"><span>02 — INTERACTIVE LAB</span><h2>From idea<br/>to interface.</h2><p>Una demo esplorabile che unisce due mondi del mio lavoro: prodotti AI e gestionali complessi.</p></div></Reveal><Reveal delay={.15}><div className="product-demo"><div className="demo-top"><div><i/><i/><i/></div><span>orbit.workspace / live demo</span><b>EC</b></div><Tabs defaultValue="ai"><TabsList><TabsTrigger value="ai">AI workspace</TabsTrigger><TabsTrigger value="data">Operations</TabsTrigger></TabsList><TabsContent value="ai"><div className="ai-panel"><aside><BrainCircuit/><b>Study copilot</b><small>Context aware · Online</small></aside><div className="chat"><p>Come posso organizzare il ripasso per l&apos;esame?</p><div><Sparkles/><span>Ho analizzato i tuoi progressi. Ti propongo un percorso in 3 sessioni, concentrandoci prima sugli argomenti con confidenza più bassa.</span></div><div className="plan"><i/><i/><i/></div></div></div></TabsContent><TabsContent value="data"><div className="ops"><div><small>SESSIONI ATTIVE</small><strong>24</strong><em>+12%</em></div><div><small>COMPLETAMENTO</small><strong>87%</strong><em>+5%</em></div><div className="ops-chart">{[35,58,42,76,65,91,72].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div></div></TabsContent></Tabs></div></Reveal></div></section>

    <section className="about shell" id="about"><Reveal><div className="about-title"><span>03 — PROFILE</span><h2>Logic in the code.<br/><em>Empathy in the product.</em></h2></div></Reveal><div className="about-grid"><Reveal><p className="lead">Sono Emma. Mi piace prendere problemi intricati, trovare il filo che li attraversa e trasformarli in software chiaro.</p></Reveal><Reveal delay={.12}><div className="bio"><p>Studio Ingegneria Informatica all’Università di Catania e sono a un esame dalla laurea. Intanto collaboro già con team e clienti, seguendo prodotti full-stack dall’interfaccia al database.</p><p>L’esperienza come tutor di matematica, fisica e informatica mi ha insegnato una cosa importante: la complessità non va nascosta, va tradotta.</p></div></Reveal></div><div className="capabilities"><div><Code2/><span>Frontend engineering</span><small>React · Next.js · TypeScript</small></div><div><Database/><span>Systems & data</span><small>Laravel · Supabase · MySQL</small></div><div><BrainCircuit/><span>AI experiences</span><small>OpenAI · Multi-agent · TTS</small></div></div></section>

    <section className="journey"><div className="shell"><Reveal><div className="journey-head"><span>04 — JOURNEY</span><h2>Still learning.<br/>Already building.</h2></div></Reveal><div className="timeline"><div><b>2021</b><span>Computer Engineering</span><small>Università di Catania</small></div><div><b>2024</b><span>AI education projects</span><small>Regione Siciliana</small></div><div><b>2025</b><span>Full-stack engineer</span><small>Products & freelance</small></div><div className="now"><b>NOW</b><span>One exam to go</span><small>Open to opportunities</small></div></div></div></section>

    <footer><div className="shell"><Reveal><span>HAVE A ROLE, AN IDEA, OR A HARD PROBLEM?</span><h2>Let&apos;s make it<br/><em>work beautifully.</em></h2></Reveal><a className="mail" href="mailto:emmacannavo@gmail.com">emmacannavo@gmail.com <ArrowUpRight/></a><div className="foot-row"><span>© 2026 EMMA CANNAVÒ</span><div><a href="https://github.com/EmmaCann">GitHub <ArrowUpRight/></a><a href="https://linkedin.com/in/emma-cannavò">LinkedIn <ArrowUpRight/></a><a href="mailto:emmacannavo@gmail.com"><Mail/> Email</a></div><a href="#top">Back to top ↑</a></div></div></footer>
  </main>;
}
