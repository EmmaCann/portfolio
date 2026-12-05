export type Locale = "it" | "en";
type Localized<T> = Record<Locale, T>;

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: Localized<string>;
  responsive?: boolean;
};

export type Project = {
  slug: string;
  name: string;
  featured?: boolean;
  appearance: "nutri" | "pepe" | "itaca" | "tutor" | "group";
  approved?: boolean;
  thesis?: boolean;
  stack?: string[];
  roles?: Localized<string[]>;
  date?: Localized<string>;
  url?: string;
  cover?: ImageAsset;
  teaser?: ImageAsset;
  mobile?: ImageAsset;
  gallery?: ImageAsset[];
  demo?: { src: string; poster: ImageAsset; description: Localized<string>; captions?: Localized<string> };
  copy: Localized<{
    category: string;
    summary: string;
    problem: string;
    contribution: string;
    decision: string;
    workflow: string;
  }>;
};

export const previewWidths = [640, 800, 1080] as const;
export function previewSource(src: string, width: 128 | (typeof previewWidths)[number]) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}

const nutriPlan: ImageAsset = {
  src: "/media/nutrigest-plan.webp", responsive: true, width: 1440, height: 840,
  alt: {
    it: "Piano alimentare dimostrativo di NutriGest con le schede dell’editor e il confronto con i target.",
    en: "Demonstration meal plan in NutriGest with editor tabs and a comparison against nutritional targets.",
  },
};

export const projects: Project[] = [
  {
    slug: "nutrigest",
    name: "NutriGest",
    featured: true,
    appearance: "nutri",
    stack: ["Next.js", "TypeScript", "Supabase"],
    date: { it: "Set – dic 2026", en: "Sep – Dec 2026" },
    teaser: nutriPlan,
    cover: {
      src: "/media/nutrigest-editor.webp", responsive: true, width: 1440, height: 840,
      alt: {
        it: "Editor del pranzo con ingredienti, porzioni in grammi e riepilogo dei valori nutrizionali.",
        en: "Lunch editor showing ingredients, portions in grams and the nutrient summary.",
      },
    },
    gallery: [{
      src: "/media/nutrigest-substitution.webp", width: 1440, height: 840,
      alt: {
        it: "Finestra di sostituzione con le quantità e le calorie del riso e del farro a confronto.",
        en: "Substitution dialog comparing the quantities and calories for rice and farro.",
      },
    }],
    demo: {
      src: "/media/nutrigest-demo.mp4",
      poster: nutriPlan,
      description: { it: "Demo NutriGest: sostituzione di un alimento", en: "NutriGest demo: replacing a food in a meal plan" },
      captions: { it: "/media/nutrigest-it.vtt", en: "/media/nutrigest-en.vtt" },
    },
    copy: {
      it: {
        category: "Software per la nutrizione",
        summary: "Un editor per comporre piani alimentari e calcolare porzioni e sostituzioni.",
        problem: "Chi prepara un piano alimentare deve distribuire i pasti nella settimana e ricalcolare le quantità quando cambia un alimento. Le modifiche devono restare coerenti con il piano in lavorazione.",
        contribution: "Ho lavorato all’editor dei piani alimentari, alla modifica delle porzioni e al calcolo delle sostituzioni.",
        decision: "Il calcolo usa quantità in grammi e conserva separatamente la quantità e l’unità mostrate nell’editor. Il piano può così usare un’unità leggibile a schermo mantenendo una base comune per i totali nutrizionali.",
        workflow: "Si apre il piano di esempio, si sceglie un alimento di un pasto e si prova una sostituzione. L’editor propone la porzione alternativa e aggiorna i totali quando si applica la modifica.",
      },
      en: {
        category: "Nutrition software",
        summary: "A meal plan editor that calculates portions and food substitutions.",
        problem: "Building a meal plan means arranging meals across the week and recalculating quantities when a food changes. Each edit needs to stay consistent with the rest of the plan.",
        contribution: "I worked on the meal plan editor, portion editing and substitution calculations.",
        decision: "Calculations use quantities in grams, while the editor stores the displayed quantity and unit separately. This keeps the on-screen unit readable and gives nutrient totals a common basis.",
        workflow: "Open the demonstration plan, choose a food in a meal and try a substitution. The editor suggests an alternative portion and updates the totals after the change is applied.",
      },
    },
  },
  {
    slug: "pepe",
    name: "Pepe",
    featured: true,
    appearance: "pepe",
    url: "https://app.speedingcorsi.it/",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "OpenAI API"],
    date: { it: "Giu 2025 – lug 2026", en: "Jun 2025 – Jul 2026" },
    cover: {
      src: "/media/pepe-chat.webp", responsive: true, width: 1440, height: 811,
      alt: {
        it: "Chat di Pepe con una spiegazione delle derivate divisa in sezioni e un passaggio evidenziato.",
        en: "Pepe chat with an explanation of derivatives arranged in sections and a key passage highlighted.",
      },
    },
    copy: {
      it: {
        category: "Tutor IA per l’università",
        summary: "Un assistente di studio che organizza le spiegazioni e raccoglie gli strumenti di ripasso in una chat.",
        problem: "Nella preparazione di un esame, materiali, domande e ripasso spesso vivono in strumenti diversi. Pepe raccoglie questi passaggi nella stessa piattaforma di studio.",
        contribution: "Nel team di quattro persone di Speeding Corsi ho lavorato alle interfacce responsive e accessibili, alla logica applicativa e alle integrazioni.",
        decision: "Le risposte del tutor sono articolate in sezioni, con passaggi chiave evidenziati e supporto alla notazione matematica. La struttura aiuta a ritrovare un passaggio anche da uno schermo stretto.",
        workflow: "La schermata mostra una domanda sulle derivate in un progetto di studio. Pepe sviluppa la risposta per passaggi e mette in evidenza il concetto da ricordare.",
      },
      en: {
        category: "AI tutor for university students",
        summary: "A study assistant that structures explanations and brings revision tools into the chat.",
        problem: "When preparing for an exam, materials, questions and revision often live in separate tools. Pepe brings those steps into one study platform.",
        contribution: "I worked on responsive and accessible interfaces, application logic and integrations in a four-person team at Speeding Corsi.",
        decision: "Tutor responses are divided into sections, with highlighted passages and support for mathematical notation. That structure makes individual steps easier to find on a narrow screen.",
        workflow: "The screenshot shows a question about derivatives within a study project. Pepe explains it step by step and highlights the concept to remember.",
      },
    },
  },
  {
    slug: "itaca",
    name: "ITACA",
    appearance: "itaca",
    roles: { it: ["Amministratori", "Staff", "Pazienti"], en: ["Administrators", "Staff", "Patients"] },
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "Axios"],
    date: { it: "Feb – ott 2025", en: "Feb – Oct 2025" },
    copy: {
      it: {
        category: "Gestionale per la riabilitazione",
        summary: "Un gestionale per coordinare appuntamenti, pagamenti e schede in un centro riabilitativo.",
        problem: "In un centro riabilitativo, chi organizza le visite e chi segue i percorsi ha responsabilità diverse. Appuntamenti, pagamenti e schede devono restare collegati.",
        contribution: "Ho lavorato al gestionale multi-ruolo e ai flussi per appuntamenti, pagamenti e schede.",
        decision: "Il ruolo determina quali funzioni e informazioni mostrare a schermo. L’interfaccia accompagna ciascuna persona verso le attività di sua competenza.",
        workflow: "Un esempio di flusso parte dalla ricerca di un appuntamento e prosegue nella scheda collegata, con accesso allo stato del pagamento per il ruolo competente.",
      },
      en: {
        category: "Rehabilitation management software",
        summary: "Management software for coordinating appointments, payments and records at a rehabilitation centre.",
        problem: "At a rehabilitation centre, scheduling visits and overseeing care are different responsibilities. Appointments, payments and records still need to stay connected.",
        contribution: "I worked on the multi-role application and its appointment, payment and record workflows.",
        decision: "The role determines which functions and information the interface displays. That gives each person a direct path to the tasks they handle.",
        workflow: "A representative workflow starts with finding an appointment and opening its linked record. The relevant role can also view the payment status.",
      },
    },
  },
  {
    slug: "studiamo-insieme",
    name: "StudIAmo Insieme",
    appearance: "tutor",
    thesis: true,
    date: { it: "Set 2024 – set 2025", en: "Sep 2024 – Sep 2025" },
    stack: ["Laravel", "React", "Inertia.js", "MySQL", "OpenAI"],
    cover: {
      src: "/media/studiamo-student.webp", responsive: true, width: 1600, height: 826,
      alt: {
        it: "Home dello studente con il selettore delle materie e lo storico delle conversazioni.",
        en: "Student home screen with the subject picker and conversation history.",
      },
    },
    gallery: [{
      src: "/media/studiamo-teacher.webp", width: 1600, height: 731,
      alt: {
        it: "Dashboard del docente con un grafico degli argomenti più richiesti dalla classe.",
        en: "Teacher dashboard with a chart of the topics the class asks about most.",
      },
    }],
    copy: {
      it: {
        category: "Tutor IA per la scuola",
        summary: "Un tutor virtuale che adatta spiegazioni ed esercizi e aiuta i docenti a seguire la classe.",
        problem: "A scuola gli studenti hanno bisogno di riprendere gli argomenti con ritmi diversi. Al docente serve capire dove la classe incontra più difficoltà.",
        contribution: "Ho contribuito a sviluppare il tutor, il percorso personalizzato dello studente e le viste per i docenti nell’ambito della mia tesi.",
        decision: "Il tutor segue un ciclo di spiegazione, esercizio, valutazione della risposta e suggerimento su come proseguire. Le viste dei docenti raggruppano le interazioni per classe e materia.",
        workflow: "Lo studente sceglie una materia e avvia una conversazione. Il docente può consultare gli argomenti più richiesti dalla classe dalla propria dashboard.",
      },
      en: {
        category: "AI tutor for secondary schools",
        summary: "A virtual tutor that adapts explanations and exercises and helps teachers follow class progress.",
        problem: "Students need to revisit school topics at different speeds, while teachers need to see where their class is having difficulties.",
        contribution: "As part of my thesis, I helped build the tutor, the personalised student journey and the teachers’ views.",
        decision: "The tutor follows a teaching cycle: explanation, exercise, assessment of the answer and a suggested next step. Teacher views group interactions by class and subject.",
        workflow: "A student picks a subject and starts a conversation. Teachers can review the topics their class asks about most on their dashboard.",
      },
    },
  },
  {
    slug: "gruppo-di-studio",
    name: "Gruppo di Studio",
    appearance: "group",
    thesis: true,
    date: { it: "Set 2024 – set 2025", en: "Sep 2024 – Sep 2025" },
    stack: ["Laravel", "React", "Inertia.js", "MySQL", "OpenAI"],
    cover: {
      src: "/media/gruppo-chat.webp", responsive: true, width: 1600, height: 896,
      alt: {
        it: "Tre avatar accanto a una conversazione di gruppo sulle leggi di Hooke.",
        en: "Three avatars beside a group conversation about Hooke’s law.",
      },
    },
    copy: {
      it: {
        category: "Studio con tre agenti IA",
        summary: "Tre agenti conversazionali simulano una sessione di studio tra compagni.",
        problem: "Ripassare da soli lascia meno spazio alle domande e alle prospettive diverse che emergono nello studio tra pari.",
        contribution: "Ho contribuito a sviluppare l’esperienza di conversazione con tre agenti e a integrarla nella piattaforma presentata nella mia tesi.",
        decision: "Ogni agente ha un profilo, uno stile e competenze proprie. I contributi hanno un interlocutore riconoscibile e possono affrontare la stessa domanda da angolazioni diverse.",
        workflow: "Lo studente propone un argomento. I tre agenti partecipano alla stessa conversazione, rappresentati da avatar accanto al pannello della chat.",
      },
      en: {
        category: "Study with three AI agents",
        summary: "Three conversational agents simulate a peer study session.",
        problem: "Revising alone leaves less room for the questions and different perspectives that come up when studying with peers.",
        contribution: "I helped build the three-agent conversation experience and integrate it into the platform presented in my thesis.",
        decision: "Each agent has its own profile, style and areas of expertise. Students can see who is responding and get different perspectives on the same question.",
        workflow: "The student introduces a topic. The three agents take part in the same conversation, represented by avatars beside the chat panel.",
      },
    },
  },
];
