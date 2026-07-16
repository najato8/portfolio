export type ProjectLink = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  highlights: string[];
  links: ProjectLink[];
};

export type SkillGroup = { name: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  location: string;
  dates: string;
  bullets: string[];
};

export type EducationItem = {
  school: string;
  degree: string;
  dates: string;
  notes: string[];
};

export type LanguageItem = { name: string; level: string };

export type ContentShape = {
  nav: Record<"about" | "projects" | "skills" | "experience" | "education" | "contact", string>;
  hero: {
    greeting: string;
    name: string;
    role: string;
    pitch: string;
    ctaProjects: string;
    ctaContact: string;
    ctaResume: string;
    location: string;
    status: string;
  };
  about: { title: string; paragraphs: string[] };
  projects: { title: string; subtitle: string; items: Project[]; liveLabel: string; repoLabel: string };
  skills: { title: string; subtitle: string; groups: SkillGroup[]; languagesTitle: string; languages: LanguageItem[] };
  experience: { title: string; subtitle: string; items: ExperienceItem[] };
  education: { title: string; subtitle: string; items: EducationItem[] };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    resumeLabel: string;
  };
  footer: { made: string; rights: string };
  themeToggle: { light: string; dark: string; toggle: string };
  localeToggle: { label: string };
};

export const socials = {
  email: "najatoudaoudouhmou@gmail.com",
  github: "https://github.com/najato8",
  linkedin: "https://www.linkedin.com/in/najat-oudaoud-ouhmou",
  resume: "/resume.pdf",
};

const projectLinksAthenaia: ProjectLink[] = [];
const projectLinksIds: ProjectLink[] = [];
const projectLinksStudent: ProjectLink[] = [
  { label: "GitHub", href: "https://github.com/najato8/student-management-app" },
];

export const content: Record<"fr" | "en", ContentShape> = {
  fr: {
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      experience: "Expérience",
      education: "Formation",
      contact: "Contact",
    },
    hero: {
      greeting: "Bonjour, je suis",
      name: "Najat Oudaoud Ouhmou",
      role: "Ingénieure en formation — Data Science, Big Data & IA",
      pitch:
        "Développeuse full-stack qui monte en compétences en Data Science et Intelligence Artificielle. À la recherche d’un stage de 2 mois (juin – juillet) pour transformer la théorie en projets concrets.",
      ctaProjects: "Voir mes projets",
      ctaContact: "Me contacter",
      ctaResume: "Télécharger le CV",
      location: "Souss-Massa, Maroc",
      status: "Disponible pour un stage",
    },
    about: {
      title: "À propos",
      paragraphs: [
        "Étudiante en cycle ingénieur à l’ENSIASD dans la spécialité Sciences des Données, Big Data & IA (2025 – 2028). Je viens d’une base solide en développement full-stack — Java / Spring Boot, Python, Flutter et bases de données relationnelles.",
        "Ce qui m’anime : appliquer la théorie à des projets concrets. J’ai appris le Machine Learning en autonomie pour concevoir un système de détection d’intrusions réseau, et j’ai développé de bout en bout une application multi-plateforme de gestion de stocks et de commandes pendant mon dernier stage.",
        "En dehors du code : ancienne présidente de l’Association Des Étudiants à l’EST Guelmim et animatrice en centres de jeunesse. J’aime autant construire des logiciels que fédérer une équipe autour d’un projet.",
      ],
    },
    projects: {
      title: "Projets",
      subtitle: "Une sélection de ce que j’ai construit — full-stack, mobile et ML.",
      liveLabel: "Voir en ligne",
      repoLabel: "Code source",
      items: [
        {
          id: "athenaia",
          name: "ATHÉNAÏA",
          tagline: "Gestion de stocks et de commandes multi-plateforme",
          description:
            "Application full-stack couvrant mobile, web et desktop, avec authentification par rôle pour trois profils utilisateurs. Conçue et développée de A à Z pendant mon stage à l’EST Guelmim.",
          tech: ["Flutter", "Flask", "MySQL", "REST API"],
          highlights: [
            "API RESTful sécurisée avec Flask et MySQL",
            "Authentification et permissions pour 3 profils utilisateurs",
            "Interface unique déployée sur mobile, web et desktop grâce à Flutter",
          ],
          links: projectLinksAthenaia,
        },
        {
          id: "ids",
          name: "Système de Détection d’Intrusion",
          tagline: "Cybersécurité par Machine Learning",
          description:
            "Projet de fin d’études au DUT : application des concepts de Machine Learning à la détection d’intrusions réseau. J’ai appris le ML en autonomie car il n’était pas au programme, puis l’ai mis en pratique sur un problème concret de cybersécurité.",
          tech: ["Python", "Machine Learning", "pandas", "Statistiques"],
          highlights: [
            "Analyse et préparation d’un jeu de données réseau",
            "Entraînement et comparaison de plusieurs modèles de classification",
            "Compétences ML acquises en autonomie hors du cursus",
          ],
          links: projectLinksIds,
        },
        {
          id: "student-management",
          name: "Student Management App",
          tagline: "Application web CRUD en Spring Boot",
          description:
            "Application web complète de gestion d’étudiants, construite avec Spring Boot et une architecture MVC en trois couches (Controller, Service, Repository) et une interface dynamique en Thymeleaf.",
          tech: ["Spring Boot", "Spring Data JPA", "Thymeleaf", "MySQL", "Bootstrap"],
          highlights: [
            "Architecture MVC en couches Controller / Service / Repository",
            "CRUD complet avec persistance via Spring Data JPA",
            "Interface web dynamique en Thymeleaf + Bootstrap",
          ],
          links: projectLinksStudent,
        },
      ],
    },
    skills: {
      title: "Compétences",
      subtitle: "Ce sur quoi je peux livrer aujourd’hui.",
      groups: [
        {
          name: "Backend",
          items: ["Java", "Spring Boot", "Python", "Flask", "FastAPI", "PHP", "REST API"],
        },
        {
          name: "Frontend & Mobile",
          items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Thymeleaf", "Flutter"],
        },
        {
          name: "Données & IA",
          items: ["SQL", "MySQL", "pandas", "Statistiques", "Machine Learning", "AI Ethics"],
        },
        {
          name: "Outils & Méthodes",
          items: ["Git", "GitHub", "Linux", "UML"],
        },
      ],
      languagesTitle: "Langues",
      languages: [
        { name: "Arabe", level: "Natif" },
        { name: "Français", level: "Courant" },
        { name: "Anglais", level: "Intermédiaire (B2)" },
      ],
    },
    experience: {
      title: "Expérience",
      subtitle: "Deux stages, deux stacks, deux livrables.",
      items: [
        {
          role: "Stagiaire développeuse full-stack",
          company: "EST Guelmim",
          location: "Guelmim, Maroc",
          dates: "Avr. 2025 – Mai 2025",
          bullets: [
            "Développement d’ATHÉNAÏA, application full-stack de gestion de stocks et commandes",
            "Conception d’une API RESTful avec Flask et MySQL",
            "Authentification pour 3 profils utilisateurs",
            "Interface multi-plateforme avec Flutter",
          ],
        },
        {
          role: "Stagiaire développeuse web",
          company: "Expert Sud Agency",
          location: "À distance",
          dates: "Juil. 2024 – Août 2024",
          bullets: [
            "Développement d’un site vitrine complet en HTML5 et CSS3",
            "Travail en autonomie et gestion du temps à distance",
          ],
        },
      ],
    },
    education: {
      title: "Formation",
      subtitle: "Un parcours orienté ingénierie logicielle puis Data Science.",
      items: [
        {
          school: "ENSIASD — École Nationale Supérieure de l’IA et des Sciences des Données",
          degree: "Cycle d’ingénieur en Sciences des Données, Big Data & IA (SDBDIA)",
          dates: "Oct. 2025 – Juin 2028",
          notes: [],
        },
        {
          school: "EST Guelmim — École Supérieure de Technologie",
          degree: "DUT en Génie Informatique",
          dates: "Sept. 2023 – Juin 2025",
          notes: [
            "Présidente de l’Association Des Étudiants",
            "Projet de fin d’études : Système de détection d’intrusion par Machine Learning",
          ],
        },
        {
          school: "Université Ibn Zohr",
          degree: "Mathématiques et Informatique",
          dates: "Sept. 2022 – Oct. 2023",
          notes: [],
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle:
        "Un stage, une collaboration, une question ? Écrivez-moi — je réponds sous 48 heures.",
      emailLabel: "Envoyer un email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      resumeLabel: "Télécharger le CV",
    },
    footer: {
      made: "Construit avec Next.js, Tailwind CSS et beaucoup de café.",
      rights: "Tous droits réservés.",
    },
    themeToggle: { light: "Clair", dark: "Sombre", toggle: "Changer de thème" },
    localeToggle: { label: "Changer de langue" },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      experience: "Experience",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I’m",
      name: "Najat Oudaoud Ouhmou",
      role: "Engineering student — Data Science, Big Data & AI",
      pitch:
        "Full-stack developer growing into Data Science and Artificial Intelligence. Looking for a 2-month internship (June – July) to turn theory into shipped work.",
      ctaProjects: "See my projects",
      ctaContact: "Get in touch",
      ctaResume: "Download résumé",
      location: "Souss-Massa, Morocco",
      status: "Available for an internship",
    },
    about: {
      title: "About",
      paragraphs: [
        "I’m an engineering student at ENSIASD in the Data Science, Big Data & AI cycle (2025 – 2028), coming from a solid full-stack background — Java / Spring Boot, Python, Flutter, and relational databases.",
        "What drives me: applying theory to real projects. I taught myself Machine Learning to build a network intrusion-detection system, and shipped a full cross-platform inventory and orders app end-to-end during my last internship.",
        "Outside code: former President of the Student Association at EST Guelmim, and youth-camp facilitator. I enjoy building software as much as rallying a team around a project.",
      ],
    },
    projects: {
      title: "Projects",
      subtitle: "A selection of what I’ve built — full-stack, mobile, and ML.",
      liveLabel: "View live",
      repoLabel: "Source code",
      items: [
        {
          id: "athenaia",
          name: "ATHÉNAÏA",
          tagline: "Cross-platform stock & order management",
          description:
            "Full-stack app spanning mobile, web and desktop, with role-based authentication for three user profiles. Designed and built end-to-end during my internship at EST Guelmim.",
          tech: ["Flutter", "Flask", "MySQL", "REST API"],
          highlights: [
            "Secure RESTful API with Flask and MySQL",
            "Authentication and permissions for 3 user profiles",
            "A single Flutter codebase deployed to mobile, web and desktop",
          ],
          links: projectLinksAthenaia,
        },
        {
          id: "ids",
          name: "Intrusion Detection System",
          tagline: "Cybersecurity with Machine Learning",
          description:
            "Final-year DUT project applying Machine Learning to network intrusion detection. I taught myself ML — it wasn’t on the curriculum — then applied it to a concrete cybersecurity problem.",
          tech: ["Python", "Machine Learning", "pandas", "Statistics"],
          highlights: [
            "Cleaned and prepared a real network dataset",
            "Trained and compared several classification models",
            "ML skills acquired independently, outside the curriculum",
          ],
          links: projectLinksIds,
        },
        {
          id: "student-management",
          name: "Student Management App",
          tagline: "Spring Boot CRUD web app",
          description:
            "Complete web application for managing students, built with Spring Boot and a layered MVC architecture (Controller / Service / Repository) with a dynamic Thymeleaf UI.",
          tech: ["Spring Boot", "Spring Data JPA", "Thymeleaf", "MySQL", "Bootstrap"],
          highlights: [
            "Layered MVC: Controller / Service / Repository",
            "Full CRUD with persistence through Spring Data JPA",
            "Dynamic web UI in Thymeleaf + Bootstrap",
          ],
          links: projectLinksStudent,
        },
      ],
    },
    skills: {
      title: "Skills",
      subtitle: "What I can deliver on today.",
      groups: [
        {
          name: "Backend",
          items: ["Java", "Spring Boot", "Python", "Flask", "FastAPI", "PHP", "REST API"],
        },
        {
          name: "Frontend & Mobile",
          items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Thymeleaf", "Flutter"],
        },
        {
          name: "Data & AI",
          items: ["SQL", "MySQL", "pandas", "Statistics", "Machine Learning", "AI Ethics"],
        },
        {
          name: "Tools & Methods",
          items: ["Git", "GitHub", "Linux", "UML"],
        },
      ],
      languagesTitle: "Languages",
      languages: [
        { name: "Arabic", level: "Native" },
        { name: "French", level: "Fluent" },
        { name: "English", level: "Intermediate (B2)" },
      ],
    },
    experience: {
      title: "Experience",
      subtitle: "Two internships, two stacks, two shipped deliverables.",
      items: [
        {
          role: "Full-stack Developer Intern",
          company: "EST Guelmim",
          location: "Guelmim, Morocco",
          dates: "Apr 2025 – May 2025",
          bullets: [
            "Built ATHÉNAÏA, a full-stack stock and order management app",
            "Designed a RESTful API with Flask and MySQL",
            "Implemented authentication for 3 user profiles",
            "Delivered a single cross-platform UI with Flutter",
          ],
        },
        {
          role: "Web Developer Intern",
          company: "Expert Sud Agency",
          location: "Remote",
          dates: "Jul 2024 – Aug 2024",
          bullets: [
            "Delivered a full company website in HTML5 and CSS3",
            "Worked autonomously and managed remote scheduling",
          ],
        },
      ],
    },
    education: {
      title: "Education",
      subtitle: "A path from software engineering into Data Science.",
      items: [
        {
          school: "ENSIASD — National School of AI and Data Sciences",
          degree: "Engineering cycle in Data Science, Big Data & AI (SDBDIA)",
          dates: "Oct 2025 – Jun 2028",
          notes: [],
        },
        {
          school: "EST Guelmim — Higher School of Technology",
          degree: "DUT in Computer Science",
          dates: "Sep 2023 – Jun 2025",
          notes: [
            "President of the Student Association",
            "Final-year project: Machine Learning-based Intrusion Detection System",
          ],
        },
        {
          school: "Ibn Zohr University",
          degree: "Mathematics and Computer Science",
          dates: "Sep 2022 – Oct 2023",
          notes: [],
        },
      ],
    },
    contact: {
      title: "Contact",
      subtitle:
        "Internship, collaboration, or a question? Drop me a line — I reply within 48 hours.",
      emailLabel: "Send an email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      resumeLabel: "Download résumé",
    },
    footer: {
      made: "Built with Next.js, Tailwind CSS and a lot of coffee.",
      rights: "All rights reserved.",
    },
    themeToggle: { light: "Light", dark: "Dark", toggle: "Toggle theme" },
    localeToggle: { label: "Change language" },
  },
};
