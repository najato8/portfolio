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

export type EduList = { label: string; items: string[] };

export type EducationItem = {
  id: string;
  number: string;
  period: string;
  school: string;
  degree?: string;
  location: string;
  icon: "bac" | "faculty" | "est" | "ensiasd";
  focusLabel: string;
  focusBody: string;
  /** Single labelled line, e.g. "Mention — Assez Bien" or "Program — SMI". */
  detail?: { label: string; value: string };
  /** Bulleted highlights. */
  bullets?: EduList;
  /** Chip list, e.g. Key Subjects / Key Courses / Specializations. */
  tags?: EduList;
};

export type EduStat = { id: string; value: string; label: string };

export type LanguageItem = { name: string; level: string };

export type Skill = { id: string; name: string; level: number };
export type SkillCategory = {
  id: "programming" | "dataai" | "web" | "databases" | "tools";
  name: string;
  description: string;
  skills: Skill[];
};
export type Competency = { id: string; name: string };

export type BeyondCategory = "leadership" | "volunteering" | "community" | "creative";

export type BeyondCard = {
  id: string;
  category: BeyondCategory;
  period: string;
  title: string;
  role: string;
  description: string;
  /** Real photos/posters shown as artifact thumbnails (paths under /public). */
  images: string[];
  skills: string[];
};

export type ContentShape = {
  nav: Record<"about" | "projects" | "skills" | "experience" | "education" | "beyond" | "contact", string>;
  hero: {
    badge: string;
    headlineTop: string;
    headlineBottom: string;
    tagline: string;
    description: string;
    ctaJourney: string;
    ctaProjects: string;
    status: string;
    location: string;
    avatarAlt: string;
    cards: { id: "curious" | "analytical" | "problem" | "learner"; label: string }[];
    social: { github: string; linkedin: string; email: string; resume: string };
  };
  about: {
    title: string;
    cards: {
      id: "curious" | "problem" | "learning" | "teamwork" | "empathy" | "goal";
      number: string;
      title: string;
      body: string;
    }[];
  };
  projects: { title: string; subtitle: string; items: Project[]; liveLabel: string; repoLabel: string };
  skills: {
    title: string;
    subtitle: string;
    highlight: { title: string; body: string };
    categories: SkillCategory[];
    competenciesTitle: string;
    competenciesSubtitle: string;
    competencies: Competency[];
  };
  experience: { title: string; subtitle: string; items: ExperienceItem[] };
  education: {
    title: string;
    subtitle: string;
    highlight: { body: string };
    items: EducationItem[];
    stats: EduStat[];
  };
  beyond: {
    title: string;
    subtitle: string;
    highlight: { title: string; body: string };
    cards: BeyondCard[];
  };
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

const projectLinksAthenaia: ProjectLink[] = [
  { label: "GitHub", href: "https://github.com/najato8/athenaia" },
];
const projectLinksIds: ProjectLink[] = [
  { label: "GitHub", href: "https://github.com/najato8/detected-ai" },
];
const projectLinksStudent: ProjectLink[] = [
  { label: "GitHub", href: "https://github.com/najato8/student-management-app" },
];

/** Real artifact photos for the Beyond section (same across locales). */
const beyondImages = {
  summerCamps: ["/beyond/summer-camp-2024.png", "/beyond/summer-camp-2025.png"],
  studentAssociation: [
    "/beyond/ade-bureau.jpg",
    "/beyond/ade-certificate.jpg",
    "/beyond/ade-presentation.jpg",
  ],
  volunteering: ["/beyond/volunteering-team.jpg"],
  creativeCommunity: ["/beyond/creative-donation.png", "/beyond/creative-talk.jpg"],
};

export const content: Record<"fr" | "en", ContentShape> = {
  fr: {
    nav: {
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      experience: "Expérience",
      education: "Formation",
      beyond: "Au-delà",
      contact: "Contact",
    },
    hero: {
      badge: "Bonjour, je suis Najat 👋",
      headlineTop: "Étudiante",
      headlineBottom: "Ingénieure en IA",
      tagline: "Transformer la curiosité en solutions intelligentes.",
      description:
        "Je crois que l’Intelligence Artificielle doit aider chacun à passer moins de temps sur les tâches répétitives et plus de temps sur les problèmes qui comptent vraiment.",
      ctaJourney: "Découvrir mon parcours",
      ctaProjects: "Voir mes projets",
      status: "Ouverte aux opportunités",
      location: "Souss-Massa, Maroc",
      avatarAlt: "Najat Oudaoud Ouhmou, étudiante ingénieure en IA",
      cards: [
        { id: "curious", label: "Esprit curieux" },
        { id: "analytical", label: "Esprit analytique" },
        { id: "problem", label: "Résolution de problèmes" },
        { id: "learner", label: "Apprentissage continu" },
      ],
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "E-mail",
        resume: "CV",
      },
    },
    about: {
      title: "Qui je suis",
      cards: [
        {
          id: "curious",
          number: "01",
          title: "Curieuse par nature",
          body: "J’adore demander « pourquoi » et « comment ». Comprendre les systèmes et trouver des schémas, c’est ce qui me fait avancer.",
        },
        {
          id: "problem",
          number: "02",
          title: "Résolution de problèmes",
          body: "J’aime décomposer les problèmes complexes et transformer les idées en solutions simples et efficaces.",
        },
        {
          id: "learning",
          number: "03",
          title: "Toujours en apprentissage",
          body: "La technologie évolue chaque jour, et moi aussi. J’explore sans cesse de nouveaux concepts et outils.",
        },
        {
          id: "teamwork",
          number: "04",
          title: "Équipe et collaboration",
          body: "Je m’épanouis dans les environnements d’équipe, où les idées se partagent et où de belles choses se construisent ensemble.",
        },
        {
          id: "empathy",
          number: "05",
          title: "Empathie et impact",
          body: "J’attache de l’importance à créer des solutions qui font une différence positive dans la vie des gens.",
        },
        {
          id: "goal",
          number: "06",
          title: "Voir grand, rester ancrée",
          body: "J’ai de grands objectifs, mais je valorise la constance, la discipline et les petits pas chaque jour.",
        },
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
      title: "Les compétences que j’utilise",
      subtitle:
        "Voici les technologies et outils avec lesquels je travaille pour construire des solutions intelligentes, efficaces et utiles.",
      highlight: {
        title: "Toujours en apprentissage",
        body: "J’aime explorer de nouvelles technologies et améliorer continuellement mes compétences.",
      },
      categories: [
        {
          id: "programming",
          name: "Programmation",
          description: "Les langages que j’utilise pour construire la logique et donner vie aux idées.",
          skills: [
            { id: "python", name: "Python", level: 90 },
            { id: "java", name: "Java", level: 80 },
            { id: "c", name: "C", level: 70 },
            { id: "javascript", name: "JavaScript", level: 75 },
            { id: "sql", name: "SQL", level: 80 },
          ],
        },
        {
          id: "dataai",
          name: "Données & IA",
          description: "Travailler avec les données pour en extraire du sens et bâtir des modèles intelligents.",
          skills: [
            { id: "ml", name: "Machine Learning", level: 80 },
            { id: "pandas", name: "Pandas", level: 85 },
            { id: "sklearn", name: "Scikit-learn", level: 80 },
            { id: "numpy", name: "NumPy", level: 85 },
            { id: "data-analysis", name: "Analyse de données", level: 80 },
          ],
        },
        {
          id: "web",
          name: "Développement web",
          description: "Construire des applications web réactives et agréables à utiliser.",
          skills: [
            { id: "html", name: "HTML", level: 90 },
            { id: "css", name: "CSS", level: 85 },
            { id: "javascript", name: "JavaScript", level: 75 },
            { id: "php", name: "PHP", level: 70 },
            { id: "flask", name: "Flask", level: 75 },
          ],
        },
        {
          id: "databases",
          name: "Bases de données",
          description: "Concevoir, gérer et interroger des bases de données.",
          skills: [
            { id: "mysql", name: "MySQL", level: 85 },
            { id: "oracle", name: "Oracle", level: 70 },
            { id: "sql-developer", name: "SQL Developer", level: 75 },
            { id: "plsql", name: "PL/SQL", level: 70 },
          ],
        },
        {
          id: "tools",
          name: "Outils & autres",
          description: "Les outils et environnements qui améliorent ma productivité.",
          skills: [
            { id: "git", name: "Git & GitHub", level: 85 },
            { id: "vscode", name: "VS Code", level: 90 },
            { id: "intellij", name: "IntelliJ IDEA", level: 80 },
            { id: "eclipse", name: "Eclipse", level: 75 },
            { id: "anaconda", name: "Anaconda", level: 80 },
          ],
        },
      ],
      competenciesTitle: "Compétences transversales",
      competenciesSubtitle:
        "Les qualités qui m’aident à aborder les problèmes avec créativité et à générer un réel impact.",
      competencies: [
        { id: "problem-solving", name: "Résolution de problèmes" },
        { id: "analytical", name: "Esprit d’analyse" },
        { id: "communication", name: "Communication" },
        { id: "teamwork", name: "Travail d’équipe" },
        { id: "adaptability", name: "Adaptabilité" },
        { id: "time", name: "Gestion du temps" },
        { id: "learning", name: "Envie d’apprendre" },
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
      title: "Mon parcours académique",
      subtitle:
        "Un chemin de croissance, d’exploration et d’apprentissage continu qui a façonné la personne et l’ingénieure que je suis aujourd’hui.",
      highlight: {
        body: "L’éducation ne se résume pas à apprendre des concepts — il s’agit de construire une perspective et un sens.",
      },
      items: [
        {
          id: "bac",
          number: "01",
          period: "2021 – 2022",
          school: "Baccalauréat — Sciences Mathématiques B",
          location: "Lycée Technique d’Excellence, Guelmim",
          icon: "bac",
          focusLabel: "Ce que j’ai appris",
          focusBody:
            "C’est là que j’ai développé ma pensée analytique et découvert ma passion pour la résolution de problèmes complexes.",
          detail: { label: "Mention", value: "Assez Bien" },
          tags: {
            label: "Matières clés",
            items: ["Mathématiques", "Sciences de l’Ingénieur", "Physique", "Informatique"],
          },
        },
        {
          id: "faculty",
          number: "02",
          period: "2022 – 2023",
          school: "Faculté des Sciences d’Agadir",
          location: "Agadir",
          icon: "faculty",
          focusLabel: "Ce que j’ai découvert",
          focusBody:
            "Même si je prévoyais de continuer en mathématiques, cette année m’a permis de réaliser que l’informatique était le domaine où je pouvais avoir un impact.",
          detail: { label: "Filière", value: "Sciences Mathématiques et Informatique (SMI)" },
          tags: {
            label: "Cours clés",
            items: ["Mathématiques", "Algorithmes", "Programmation", "Algèbre linéaire", "Analyse"],
          },
        },
        {
          id: "est",
          number: "03",
          period: "2023 – 2025",
          school: "EST Guelmim",
          degree: "DUT – Génie Informatique",
          location: "Guelmim",
          icon: "est",
          focusLabel: "Ce qui m’a formée",
          focusBody:
            "Au-delà des compétences techniques, cette période a développé mon leadership à travers la vie étudiante, les activités communautaires et mon premier projet de recherche en IA.",
          bullets: {
            label: "Points forts",
            items: [
              "Présidente de l’Association des Étudiants (ADE)",
              "Projet de recherche IA : DETECTED AI",
              "Projets de développement web",
              "Bases de données & réseaux",
            ],
          },
        },
        {
          id: "ensiasd",
          number: "04",
          period: "2025 – Présent",
          school: "ENSIASD — Taroudant",
          degree: "Cycle ingénieur · Sciences des Données, Big Data & IA",
          location: "Taroudant",
          icon: "ensiasd",
          focusLabel: "Focus actuel",
          focusBody:
            "Construire des systèmes intelligents qui combinent données, machine learning et génie logiciel pour résoudre des problèmes concrets et utiles.",
          tags: {
            label: "Spécialisations",
            items: [
              "Intelligence Artificielle",
              "Machine Learning",
              "Big Data",
              "Data Engineering",
              "Deep Learning",
            ],
          },
        },
      ],
      stats: [
        { id: "years", value: "4+", label: "Ans d’apprentissage" },
        { id: "institutions", value: "4", label: "Établissements" },
        { id: "courses", value: "+15", label: "Cours clés" },
        { id: "achievements", value: "Plusieurs", label: "Expériences & réussites" },
        { id: "goal", value: "1", label: "Objectif : un impact réel" },
      ],
    },
    beyond: {
      title: "Au-delà de l’ingénierie",
      subtitle:
        "Des moments hors des salles de cours qui ont façonné mon état d’esprit, forgé mon leadership et renforcé mon engagement envers les gens.",
      highlight: {
        title: "Des expériences qui comptent",
        body: "Pas seulement des activités, mais des leçons qui restent avec moi.",
      },
      cards: [
        {
          id: "summer-camps",
          category: "leadership",
          period: "2024",
          title: "Colonies de vacances",
          role: "Animatrice de camps pour jeunes",
          description:
            "J’ai encadré des activités éducatives et récréatives pour des enfants et des adolescents dans plusieurs villes.",
          images: beyondImages.summerCamps,
          skills: ["Leadership", "Communication", "Créativité"],
        },
        {
          id: "student-association",
          category: "community",
          period: "2023 – 2024",
          title: "Association des étudiants",
          role: "Présidente",
          description:
            "J’ai organisé des événements ayant eu un réel impact sur la vie du campus et l’engagement étudiant.",
          images: beyondImages.studentAssociation,
          skills: ["Leadership", "Organisation", "Travail d’équipe"],
        },
        {
          id: "volunteering",
          category: "volunteering",
          period: "2023",
          title: "Bénévolat",
          role: "Bénévole en centre de santé",
          description:
            "J’ai accompagné le personnel médical et les patients par la traduction, l’orientation et l’aide administrative.",
          images: beyondImages.volunteering,
          skills: ["Empathie", "Responsabilité", "Service"],
        },
        {
          id: "creative-community",
          category: "creative",
          period: "2022 – 2024",
          title: "Clubs universitaires",
          role: "Conceptrice d’activités",
          description:
            "J’ai conçu des activités créatives et éducatives qui encouragent l’apprentissage par le jeu et la découverte.",
          images: beyondImages.creativeCommunity,
          skills: ["Créativité", "Résolution de problèmes", "Travail d’équipe"],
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
      beyond: "Beyond",
      contact: "Contact",
    },
    hero: {
      badge: "Hi, I’m Najat 👋",
      headlineTop: "AI Engineering",
      headlineBottom: "Student",
      tagline: "Turning curiosity into intelligent solutions.",
      description:
        "I believe Artificial Intelligence should help people spend less time on repetitive work and more time solving meaningful problems.",
      ctaJourney: "Explore My Journey",
      ctaProjects: "View Projects",
      status: "Open to opportunities",
      location: "Souss-Massa, Morocco",
      avatarAlt: "Najat Oudaoud Ouhmou, AI engineering student",
      cards: [
        { id: "curious", label: "Curious Mind" },
        { id: "analytical", label: "Analytical Thinker" },
        { id: "problem", label: "Problem Solver" },
        { id: "learner", label: "Lifelong Learner" },
      ],
      social: {
        github: "GitHub",
        linkedin: "LinkedIn",
        email: "Email",
        resume: "CV",
      },
    },
    about: {
      title: "Who I Am",
      cards: [
        {
          id: "curious",
          number: "01",
          title: "Curious by nature",
          body: "I love asking “why” and “how”. Understanding systems and finding patterns is what drives me.",
        },
        {
          id: "problem",
          number: "02",
          title: "Problem solver",
          body: "I enjoy breaking down complex problems and turning ideas into simple, effective solutions.",
        },
        {
          id: "learning",
          number: "03",
          title: "Always learning",
          body: "Technology evolves every day, and so do I. I’m always exploring new concepts and tools.",
        },
        {
          id: "teamwork",
          number: "04",
          title: "People & teamwork",
          body: "I thrive in team environments, where ideas are shared and great things are built together.",
        },
        {
          id: "empathy",
          number: "05",
          title: "Empathy & impact",
          body: "I care about creating solutions that make a positive difference in people’s lives.",
        },
        {
          id: "goal",
          number: "06",
          title: "Dream big, stay grounded",
          body: "I have big goals, but I value consistency, discipline, and small steps every day.",
        },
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
      title: "Skills I Use",
      subtitle:
        "These are the technologies and tools I work with to build intelligent, efficient and meaningful solutions.",
      highlight: {
        title: "Always learning",
        body: "I enjoy exploring new technologies and continuously improving my skills.",
      },
      categories: [
        {
          id: "programming",
          name: "Programming",
          description: "Languages I use to build logic and bring ideas to life.",
          skills: [
            { id: "python", name: "Python", level: 90 },
            { id: "java", name: "Java", level: 80 },
            { id: "c", name: "C", level: 70 },
            { id: "javascript", name: "JavaScript", level: 75 },
            { id: "sql", name: "SQL", level: 80 },
          ],
        },
        {
          id: "dataai",
          name: "Data & AI",
          description: "Working with data to extract insights and build intelligent models.",
          skills: [
            { id: "ml", name: "Machine Learning", level: 80 },
            { id: "pandas", name: "Pandas", level: 85 },
            { id: "sklearn", name: "Scikit-learn", level: 80 },
            { id: "numpy", name: "NumPy", level: 85 },
            { id: "data-analysis", name: "Data Analysis", level: 80 },
          ],
        },
        {
          id: "web",
          name: "Web Development",
          description: "Building responsive and user-friendly web applications.",
          skills: [
            { id: "html", name: "HTML", level: 90 },
            { id: "css", name: "CSS", level: 85 },
            { id: "javascript", name: "JavaScript", level: 75 },
            { id: "php", name: "PHP", level: 70 },
            { id: "flask", name: "Flask", level: 75 },
          ],
        },
        {
          id: "databases",
          name: "Databases",
          description: "Designing, managing and querying databases.",
          skills: [
            { id: "mysql", name: "MySQL", level: 85 },
            { id: "oracle", name: "Oracle", level: 70 },
            { id: "sql-developer", name: "SQL Developer", level: 75 },
            { id: "plsql", name: "PL/SQL", level: 70 },
          ],
        },
        {
          id: "tools",
          name: "Tools & Others",
          description: "Tools and environments that improve my productivity.",
          skills: [
            { id: "git", name: "Git & GitHub", level: 85 },
            { id: "vscode", name: "VS Code", level: 90 },
            { id: "intellij", name: "IntelliJ IDEA", level: 80 },
            { id: "eclipse", name: "Eclipse", level: 75 },
            { id: "anaconda", name: "Anaconda", level: 80 },
          ],
        },
      ],
      competenciesTitle: "Core Competencies",
      competenciesSubtitle:
        "The skills that help me approach problems creatively and deliver real impact.",
      competencies: [
        { id: "problem-solving", name: "Problem Solving" },
        { id: "analytical", name: "Analytical Thinking" },
        { id: "communication", name: "Communication" },
        { id: "teamwork", name: "Teamwork" },
        { id: "adaptability", name: "Adaptability" },
        { id: "time", name: "Time Management" },
        { id: "learning", name: "Learning Mindset" },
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
      title: "My Education Journey",
      subtitle:
        "A path of growth, exploration and continuous learning that shaped the person and engineer I am today.",
      highlight: {
        body: "Education is not just about learning concepts — it’s about building perspective and purpose.",
      },
      items: [
        {
          id: "bac",
          number: "01",
          period: "2021 – 2022",
          school: "Baccalaureate — Mathematical Sciences B",
          location: "Lycée Technique d’Excellence, Guelmim",
          icon: "bac",
          focusLabel: "What I learned",
          focusBody:
            "This is where I developed my analytical thinking and discovered my passion for solving complex problems.",
          detail: { label: "Honours", value: "Assez Bien (Good)" },
          tags: {
            label: "Key Subjects",
            items: ["Mathematics", "Engineering Sciences", "Physics", "Computer Science"],
          },
        },
        {
          id: "faculty",
          number: "02",
          period: "2022 – 2023",
          school: "Faculty of Sciences, Agadir",
          location: "Agadir",
          icon: "faculty",
          focusLabel: "What I discovered",
          focusBody:
            "Although I initially planned to continue in mathematics, this year helped me realize that computer science was the field where I could create impact.",
          detail: { label: "Program", value: "Mathematical Sciences & Computer Science (SMI)" },
          tags: {
            label: "Key Courses",
            items: ["Mathematics", "Algorithms", "Programming", "Linear Algebra", "Analysis"],
          },
        },
        {
          id: "est",
          number: "03",
          period: "2023 – 2025",
          school: "EST Guelmim",
          degree: "DUT – Computer Engineering",
          location: "Guelmim",
          icon: "est",
          focusLabel: "What shaped me",
          focusBody:
            "Beyond technical skills, this period developed my leadership through student life, community activities and my first AI research project.",
          bullets: {
            label: "Highlights",
            items: [
              "President of the Student Association (ADE)",
              "AI research project: DETECTED AI",
              "Web development projects",
              "Databases & networks",
            ],
          },
        },
        {
          id: "ensiasd",
          number: "04",
          period: "2025 – Present",
          school: "ENSIASD — Taroudant",
          degree: "Engineering Cycle · Data Science, Big Data & AI",
          location: "Taroudant",
          icon: "ensiasd",
          focusLabel: "Current focus",
          focusBody:
            "Building intelligent systems that combine data, machine learning and software engineering to solve meaningful real-world problems.",
          tags: {
            label: "Specializations",
            items: [
              "Artificial Intelligence",
              "Machine Learning",
              "Big Data",
              "Data Engineering",
              "Deep Learning",
            ],
          },
        },
      ],
      stats: [
        { id: "years", value: "4+", label: "Years of learning" },
        { id: "institutions", value: "4", label: "Institutions" },
        { id: "courses", value: "+15", label: "Key courses" },
        { id: "achievements", value: "Many", label: "Experiences & achievements" },
        { id: "goal", value: "1", label: "Goal: real-world impact" },
      ],
    },
    beyond: {
      title: "Beyond Engineering",
      subtitle:
        "Moments outside the classroom that shaped my mindset, built my leadership, and strengthened my commitment to people.",
      highlight: {
        title: "Experiences that matter",
        body: "Not just activities, but lessons that stay with me.",
      },
      cards: [
        {
          id: "summer-camps",
          category: "leadership",
          period: "2024",
          title: "Summer Camps",
          role: "Youth Camp Facilitator",
          description:
            "Led educational and recreational activities for children and teenagers across multiple cities.",
          images: beyondImages.summerCamps,
          skills: ["Leadership", "Communication", "Creativity"],
        },
        {
          id: "student-association",
          category: "community",
          period: "2023 – 2024",
          title: "Student Association",
          role: "President",
          description:
            "Organized events that had a real impact on campus life and student engagement.",
          images: beyondImages.studentAssociation,
          skills: ["Leadership", "Organization", "Teamwork"],
        },
        {
          id: "volunteering",
          category: "volunteering",
          period: "2023",
          title: "Volunteering",
          role: "Health Center Volunteer",
          description:
            "Supported medical staff and patients through translation, guidance and administrative assistance.",
          images: beyondImages.volunteering,
          skills: ["Empathy", "Responsibility", "Service"],
        },
        {
          id: "creative-community",
          category: "creative",
          period: "2022 – 2024",
          title: "University Clubs",
          role: "Activity Designer",
          description:
            "Designed creative and educational activities that encourage learning through fun and discovery.",
          images: beyondImages.creativeCommunity,
          skills: ["Creativity", "Problem Solving", "Teamwork"],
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
