import type { Locale } from "@/lib/locale-context";

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  /** "contain" shows the whole image; "cover" fills the frame and crops. */
  fit: "contain" | "cover";
  /** Background behind a "contain" image, to blend with the screenshot. */
  background?: string;
  objectPosition?: string;
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  problem: string;
  did: string;
  /** Team project: the "what we did" label is used, and an optional "My role" line. */
  team?: boolean;
  role?: string;
  result: string;
  tech: string[];
  image: ProjectImage & { alt: string };
  code: string;
  demo?: string;
};

export type OtherProject = { name: string; description: string; code: string };
export type SkillRow = { label: string; items: string };
export type TimelineItem = { period: string; title: string; place: string };
export type EngagementItem = { period: string; title: string; description: string };

export type ContentShape = {
  meta: { title: string; description: string };
  nav: {
    projects: string;
    skills: string;
    journey: string;
    engagement: string;
    contact: string;
    cv: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    availability: string;
    availabilityShort: string;
    role: string;
    tagline: string;
    tools: string;
    ctaProjects: string;
    ctaCv: string;
    location: string;
    photoAlt: string;
  };
  projects: {
    title: string;
    subtitle: string;
    didLabel: string;
    didTeamLabel: string;
    roleLabel: string;
    resultLabel: string;
    codeLabel: string;
    demoLabel: string;
    othersTitle: string;
    items: Project[];
    others: OtherProject[];
  };
  skills: { title: string; subtitle: string; rows: SkillRow[] };
  journey: {
    title: string;
    educationLabel: string;
    experienceLabel: string;
    education: TimelineItem[];
    experience: TimelineItem[];
  };
  engagement: { title: string; subtitle: string; items: EngagementItem[] };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    linkedin: string;
    github: string;
    rights: string;
  };
};

export const socials = {
  email: "najatoudaoudouhmou@gmail.com",
  github: "https://github.com/najato8",
  linkedin: "https://www.linkedin.com/in/najat-oudaoud-ouhmou",
  /** The CV in the language the visitor is reading. */
  resume: { fr: "/resume.pdf", en: "/resume-en.pdf" } satisfies Record<Locale, string>,
};

/* Images and links are the same in both languages. */
const images = {
  detectedAi: {
    src: "/projects/detected-ai.jpg",
    width: 1280,
    height: 589,
    fit: "contain",
    background: "#0E0E11",
  },
  pipeline: {
    src: "/projects/ecommerce-pipeline.png",
    width: 1200,
    height: 500,
    fit: "contain",
    background: "#FFFFFF",
  },
  housePrices: {
    src: "/projects/house-prices.jpg",
    width: 800,
    height: 600,
    fit: "cover",
    objectPosition: "50% 55%",
  },
} satisfies Record<string, ProjectImage>;

const repos = {
  detectedAi: "https://github.com/najato8/detected-ai",
  pipeline: "https://github.com/najato8/ecommerce-realtime-pipeline",
  housePrices: "https://github.com/najato8/bangalore-house-prices",
  athenaia: "https://github.com/najato8/athenaia",
  student: "https://github.com/najato8/student-management-app",
};

const tech = {
  detectedAi: ["Python", "scikit-learn", "Scapy", "Flask", "WebSockets"],
  pipeline: ["Kafka", "Spark Streaming", "HDFS", "Python"],
  housePrices: ["pandas", "scikit-learn", "Flask", "JavaScript"],
};

export const content: Record<Locale, ContentShape> = {
  fr: {
    meta: {
      title: "Najat Oudaoud Ouhmou — Élève ingénieure Data & IA",
      description:
        "Élève ingénieure en Data Science, Big Data et IA à l'ENSIASD (Maroc). Je cherche un stage d'été 2027 en Data / IA.",
    },
    nav: {
      projects: "Projets",
      skills: "Compétences",
      journey: "Parcours",
      engagement: "Engagement",
      contact: "Contact",
      cv: "CV",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
      languageLabel: "Langue",
    },
    hero: {
      availability: "Disponible : stage d'été 2027, dès début juin",
      availabilityShort: "Disponible : stage d'été 2027",
      role: "Élève ingénieure Data & IA · ENSIASD",
      tagline:
        "Je construis des modèles de Machine Learning et des pipelines de données qui répondent à de vrais besoins.",
      tools: "Python | SQL | scikit-learn | Spark | Kafka",
      ctaProjects: "Voir mes projets",
      ctaCv: "Télécharger mon CV",
      location: "Souss-Massa, Maroc · ouverte au télétravail",
      photoAlt: "Portrait de Najat Oudaoud Ouhmou",
    },
    projects: {
      title: "Projets",
      subtitle: "Mes projets en Data et en IA : le problème, ce que j'ai fait, le résultat.",
      didLabel: "Ce que j'ai fait :",
      didTeamLabel: "Ce que nous avons fait :",
      roleLabel: "Mon rôle :",
      resultLabel: "Résultat :",
      codeLabel: "Code",
      demoLabel: "Démo",
      othersTitle: "Autres projets",
      items: [
        {
          id: "detected-ai",
          tag: "Machine Learning · PFE de DUT · équipe de 3",
          title: "Détection d'intrusion réseau en temps réel",
          problem: "Repérer une attaque au moment où elle arrive, pas après coup.",
          did: "Capture des paquets avec Scapy, 3 modèles comparés, alertes en direct sur un tableau de bord web.",
          role: "le développement de l'application web et l'intégration du modèle, en binôme avec une collègue.",
          result: "SVM à 85 % d'exactitude et 93 % de précision.",
          team: true,
          tech: tech.detectedAi,
          image: {
            ...images.detectedAi,
            alt: "Tableau de bord de DETECTED IA : paquets analysés, menaces détectées et alertes en direct",
          },
          code: repos.detectedAi,
        },
        {
          id: "ecommerce-pipeline",
          tag: "Big Data · streaming",
          title: "Pipeline e-commerce en temps réel",
          problem: "Analyser des commandes en ligne au fil de l'eau, sans attendre la fin de la journée.",
          did: "Producteur Python → Kafka → Spark Streaming en micro-lots de 5 s → stockage HDFS.",
          result: "1 963 commandes traitées et visualisées par pays et par produit.",
          tech: tech.pipeline,
          image: { ...images.pipeline, alt: "Graphiques des commandes par pays et par produit" },
          code: repos.pipeline,
        },
        {
          id: "house-prices",
          tag: "Machine Learning · formation Orange Digital Center",
          title: "Estimation des prix immobiliers",
          problem:
            "Estimer le prix d'un logement à Bangalore à partir de sa surface, ses pièces et son quartier.",
          did: "Nettoyage de 13 320 annonces, 3 modèles comparés, API Flask et interface web pour estimer un prix.",
          result: "R² de 0,85 sur les données de test.",
          tech: tech.housePrices,
          image: { ...images.housePrices, alt: "Capture de l'application d'estimation des prix" },
          code: repos.housePrices,
        },
      ],
      others: [
        {
          name: "ATHÉNAÏA",
          description: "gestion de stocks multi-plateforme, réalisée en stage (Flutter, Flask, MySQL)",
          code: repos.athenaia,
        },
        {
          name: "Student Management",
          description: "application web CRUD en architecture MVC (Spring Boot, JPA)",
          code: repos.student,
        },
      ],
    },
    skills: {
      title: "Compétences",
      subtitle: "Les outils que j'ai utilisés dans mes projets.",
      rows: [
        { label: "Langages", items: "Python · SQL · Java" },
        { label: "Data & ML", items: "pandas · NumPy · scikit-learn · Matplotlib" },
        { label: "Big Data", items: "Kafka · Spark · Hadoop / HDFS" },
        { label: "Bases de données", items: "MySQL · PostgreSQL · Oracle · NoSQL" },
        { label: "Outils", items: "Git · Docker · Flask" },
        { label: "Langues", items: "Arabe et amazigh (langues maternelles) · Français (B2) · Anglais (B2)" },
      ],
    },
    journey: {
      title: "Parcours",
      educationLabel: "Formation",
      experienceLabel: "Expérience",
      education: [
        {
          period: "2025 – aujourd'hui",
          title: "Cycle ingénieur, Data Science, Big Data & IA",
          place: "ENSIASD, Taroudant",
        },
        {
          period: "2023 – 2025",
          title: "DUT Génie informatique",
          place: "EST Guelmim · projet de fin d'études en Machine Learning",
        },
      ],
      experience: [
        {
          period: "Juin – juillet 2026 · Agadir",
          title: "Stagiaire développeuse logicielle",
          place:
            "Développeur Informatique .ma · algorithme de scoring de contenu (Spring Boot) et module de facturation automatique livré à un client (ERPNext, Python)",
        },
        {
          period: "Avril – mai 2025 · Guelmim",
          title: "Stagiaire développeuse full-stack",
          place: "EST Guelmim · conception d'ATHÉNAÏA, API REST et 3 profils d'utilisateurs",
        },
        {
          period: "Juillet – août 2024 · à distance",
          title: "Stagiaire développeuse web",
          place: "Expert Sud Agency · site vitrine complet, en autonomie",
        },
      ],
    },
    engagement: {
      title: "Engagement",
      subtitle: "Ce que j'ai appris en dehors des cours : encadrer, organiser, travailler en équipe.",
      items: [
        {
          period: "2024",
          title: "Animatrice de colonies de vacances",
          description: "Encadrement d'enfants et d'adolescents.",
        },
        {
          period: "2024 – 2025",
          title: "Présidente de l'association des étudiants",
          description: "EST Guelmim.",
        },
        { period: "2022 – 2024", title: "Clubs universitaires", description: "Conception d'activités." },
        {
          period: "2023 et 2024",
          title: "Bénévole au programme national Motatawi3",
          description: "Missions en établissement de santé : accueil, orientation des patients, traduction.",
        },
      ],
    },
    contact: {
      title: "Vous cherchez une stagiaire Data pour l'été 2027 ?",
      subtitle: "Mon CV et le code de mes projets sont à votre disposition.",
      email: "M'écrire un e-mail",
      linkedin: "LinkedIn",
      github: "GitHub",
      rights: "Najat Oudaoud Ouhmou",
    },
  },

  en: {
    meta: {
      title: "Najat Oudaoud Ouhmou — Data & AI engineering student",
      description:
        "Engineering student in Data Science, Big Data and AI at ENSIASD (Morocco). Looking for a summer 2027 internship in Data / AI.",
    },
    nav: {
      projects: "Projects",
      skills: "Skills",
      journey: "Background",
      engagement: "Involvement",
      contact: "Contact",
      cv: "Resume",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Language",
    },
    hero: {
      availability: "Available: summer 2027 internship, from early June",
      availabilityShort: "Available: summer 2027 internship",
      role: "Data & AI engineering student · ENSIASD",
      tagline: "I build Machine Learning models and data pipelines that answer real needs.",
      tools: "Python | SQL | scikit-learn | Spark | Kafka",
      ctaProjects: "See my projects",
      ctaCv: "Download my resume",
      location: "Souss-Massa, Morocco · open to remote work",
      photoAlt: "Portrait of Najat Oudaoud Ouhmou",
    },
    projects: {
      title: "Projects",
      subtitle: "My Data and AI projects: the problem, what I did, the result.",
      didLabel: "What I did:",
      didTeamLabel: "What we did:",
      roleLabel: "My role:",
      resultLabel: "Result:",
      codeLabel: "Code",
      demoLabel: "Demo",
      othersTitle: "Other projects",
      items: [
        {
          id: "detected-ai",
          tag: "Machine Learning · DUT final project · team of 3",
          title: "Real-time network intrusion detection",
          problem: "Spot an attack as it happens, not after the fact.",
          did: "Packet capture with Scapy, 3 models compared, live alerts on a web dashboard.",
          role: "building the web application and integrating the model, working in a pair with a colleague.",
          result: "SVM with 85% accuracy and 93% precision.",
          team: true,
          tech: tech.detectedAi,
          image: {
            ...images.detectedAi,
            alt: "DETECTED IA dashboard: packets analysed, threats detected and live alerts",
          },
          code: repos.detectedAi,
        },
        {
          id: "ecommerce-pipeline",
          tag: "Big Data · streaming",
          title: "Real-time e-commerce pipeline",
          problem: "Analyse online orders as they arrive, without waiting for the end of the day.",
          did: "Python producer → Kafka → Spark Streaming in 5-second micro-batches → HDFS storage.",
          result: "1,963 orders processed and charted by country and product.",
          tech: tech.pipeline,
          image: { ...images.pipeline, alt: "Charts of orders by country and by product" },
          code: repos.pipeline,
        },
        {
          id: "house-prices",
          tag: "Machine Learning · Orange Digital Center training",
          title: "House price estimation",
          problem: "Estimate the price of a home in Bangalore from its area, rooms and neighbourhood.",
          did: "Cleaned 13,320 listings, compared 3 models, built a Flask API and a web page to estimate a price.",
          result: "R² of 0.85 on the test set.",
          tech: tech.housePrices,
          image: { ...images.housePrices, alt: "Screenshot of the price estimation app" },
          code: repos.housePrices,
        },
      ],
      others: [
        {
          name: "ATHÉNAÏA",
          description: "cross-platform stock management, built during an internship (Flutter, Flask, MySQL)",
          code: repos.athenaia,
        },
        {
          name: "Student Management",
          description: "CRUD web app with an MVC architecture (Spring Boot, JPA)",
          code: repos.student,
        },
      ],
    },
    skills: {
      title: "Skills",
      subtitle: "The tools I have used in my projects.",
      rows: [
        { label: "Languages", items: "Python · SQL · Java" },
        { label: "Data & ML", items: "pandas · NumPy · scikit-learn · Matplotlib" },
        { label: "Big Data", items: "Kafka · Spark · Hadoop / HDFS" },
        { label: "Databases", items: "MySQL · PostgreSQL · Oracle · NoSQL" },
        { label: "Tools", items: "Git · Docker · Flask" },
        { label: "Spoken languages", items: "Arabic and Amazigh (native) · French (B2) · English (B2)" },
      ],
    },
    journey: {
      title: "Background",
      educationLabel: "Education",
      experienceLabel: "Experience",
      education: [
        {
          period: "2025 – present",
          title: "Engineering degree, Data Science, Big Data & AI",
          place: "ENSIASD, Taroudant",
        },
        {
          period: "2023 – 2025",
          title: "Two-year technology degree (DUT) in Computer Engineering",
          place: "EST Guelmim · final project in Machine Learning",
        },
      ],
      experience: [
        {
          period: "June – July 2026 · Agadir",
          title: "Software developer intern",
          place:
            "Développeur Informatique .ma · content scoring algorithm (Spring Boot) and an automated billing module delivered to a client (ERPNext, Python)",
        },
        {
          period: "April – May 2025 · Guelmim",
          title: "Full-stack developer intern",
          place: "EST Guelmim · built ATHÉNAÏA, a REST API and 3 user roles",
        },
        {
          period: "July – August 2024 · remote",
          title: "Web developer intern",
          place: "Expert Sud Agency · complete company website, working independently",
        },
      ],
    },
    engagement: {
      title: "Involvement",
      subtitle: "What I learned outside class: leading, organising, working as a team.",
      items: [
        {
          period: "2024",
          title: "Summer camp counsellor",
          description: "Looked after children and teenagers.",
        },
        { period: "2024 – 2025", title: "President of the student association", description: "EST Guelmim." },
        { period: "2022 – 2024", title: "University clubs", description: "Designed activities." },
        {
          period: "2023 and 2024",
          title: "Volunteer, Motatawi3 national programme",
          description: "Assignments in health facilities: welcoming and guiding patients, translation.",
        },
      ],
    },
    contact: {
      title: "Looking for a Data intern for summer 2027?",
      subtitle: "My resume and the code of my projects are available.",
      email: "Send me an email",
      linkedin: "LinkedIn",
      github: "GitHub",
      rights: "Najat Oudaoud Ouhmou",
    },
  },
};
