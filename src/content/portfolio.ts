export interface PortfolioDetailSection {
  eyebrow: string;
  title: string;
  body: string;
  bullets?: string[];
}

export interface PortfolioMetric {
  label: string;
  value: string;
}

export interface PortfolioLink {
  label: string;
  href: string;
}

export interface CaseStudyContent {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  challenge: string;
  impact: string;
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface ProjectContent {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  demo?: string;
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface EventContent {
  slug: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

export interface ExperienceContent {
  slug: string;
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  summary: string;
  metrics: PortfolioMetric[];
  detailSections: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

// Edit this file only when you want to add, remove, or rewrite portfolio content.
// The section components consume these arrays directly and keep their unique layouts.

export const caseStudies: CaseStudyContent[] = [];

export const projects: ProjectContent[] = [
  {
    slug: "rezbuddy",
    title: "RezBuddy - Resume Analyzer",
    description:
      "Analyze and optimize your resume for ATS compatibility and job matching. Get AI-powered feedback to improve your CV.",
    image: "/rezbuddy.png",
    tech: ["React", "TypeScript", "TailwindCSS", "PuterJS", "Zustand"],
    github: "https://github.com/prakharverma057/resume-analyzer",
    demo: "https://rezbuddy.vercel.app",
    summary:
      "A focused resume analysis tool that turns a fuzzy job search problem into a clear, guided optimization workflow.",
    metrics: [
      { label: "ATS lift", value: "+90%" },
      { label: "Core flow", value: "Resume scan" },
      { label: "Stack", value: "React / TS" },
    ],
    detailSections: [
      {
        eyebrow: "Context",
        title: "Why this existed",
        body: "The resume problem is usually invisible: users only know they are not getting callbacks. RezBuddy was built to surface the missing signals, explain them in plain language, and reduce the uncertainty around ATS screening.",
      },
      {
        eyebrow: "Approach",
        title: "How the experience works",
        body: "I shaped the product around a single loop: upload, analyze, compare, and improve. The interface keeps the feedback readable, the action steps obvious, and the emotional tone constructive instead of critical.",
        bullets: [
          "Fast resume parsing with clear quality cues",
          "Actionable feedback tied to job alignment",
          "Simple optimization loop for repeated iterations",
        ],
      },
      {
        eyebrow: "Outcome",
        title: "What it demonstrates",
        body: "RezBuddy shows how product thinking and implementation can meet in one focused utility: a practical tool that helps users move faster with more confidence.",
      },
    ],
    links: [
      { label: "Live project", href: "https://rezbuddy.vercel.app" },
      {
        label: "Source code",
        href: "https://github.com/prakharverma057/resume-analyzer",
      },
    ],
  },
  {
    slug: "zentry",
    title: "Zentry - Metagame Marketplace",
    description:
      "A UI clone of Awwwards.com website; zentry.com. Build with Custom media kits.",
    image: "/zenclone.png",
    tech: ["React", "GSAP", "TailwindCSS", "UI kits"],
    github: "https://github.com/prakharverma057/AwwwardsGame",
    demo: "https://zenclone.netlify.app",
    summary:
      "A motion-heavy interface experiment focused on premium pacing, layered UI, and visual rhythm.",
    metrics: [
      { label: "Stack", value: "React + GSAP" },
      { label: "Focus", value: "UI motion" },
      { label: "Type", value: "Clone study" },
    ],
    detailSections: [
      {
        eyebrow: "Intent",
        title: "What I wanted to practice",
        body: "This project was a chance to study how motion, spacing, and visual tempo contribute to a premium feel. The priority was not to ship fast, but to understand the mechanics of polished web motion.",
      },
      {
        eyebrow: "Build",
        title: "What the implementation emphasized",
        body: "I focused on sequencing, responsive composition, and keeping interactions elegant rather than noisy. The result is a controlled clone that still feels intentional.",
      },
    ],
    links: [
      { label: "Live project", href: "https://zenclone.netlify.app" },
      {
        label: "Source code",
        href: "https://github.com/prakharverma057/AwwwardsGame",
      },
    ],
  },
  {
    slug: "rawghub",
    title: "RawgHub - Game discovery platform",
    description:
      "Discover over 500.000+ games with sorting/searching/filtering features. made with ReactTS, Chakra UI.",
    image: "/rawghub.png",
    tech: ["React", "TypeScript", "Chakra UI", "Axios", "Rawg API"],
    github: "https://github.com/prakharverma057/rawghub",
    demo: "https://rawghub.netlify.app",
    summary:
      "A discovery platform centered on search, filters, and fast browsing across a large dataset.",
    metrics: [
      { label: "Games", value: "500k+" },
      { label: "UI", value: "Chakra UI" },
      { label: "Core value", value: "Discovery" },
    ],
    detailSections: [
      {
        eyebrow: "Problem",
        title: "Why this app exists",
        body: "When a dataset is huge, browsing quality becomes a product feature. I wanted to make exploration feel quick, structured, and pleasant even with a large volume of content.",
      },
      {
        eyebrow: "Build",
        title: "How the experience stays usable",
        body: "Search, filter, and sorting controls were designed to reduce friction. The interface keeps the user close to the result rather than pushing them through unnecessary pages.",
      },
    ],
    links: [
      { label: "Live project", href: "https://rawghub.netlify.app" },
      {
        label: "Source code",
        href: "https://github.com/prakharverma057/rawghub",
      },
    ],
  },
];

export const events: EventContent[] = [
  {
    slug: "zealicon",
    title: "Zealicon - Fest Management",
    description:
      "Led, managed and organised JSSATE's annual fest with a footfall of 15,000+ students for continuously 4 years.",
    image: "/zealicon.png",
    tech: [
      "Operations",
      "Outreach",
      "Brand management",
      "Conflict resolve",
      "Leadership",
      "Sponsorships",
    ],
    summary:
      "A recurring event operations story that blends leadership, sponsorships, and live coordination into one system.",
    metrics: [
      { label: "Footfall", value: "15,000+" },
      { label: "Run", value: "4 years" },
      { label: "Scope", value: "End-to-end" },
    ],
    detailSections: [
      {
        eyebrow: "Context",
        title: "Why continuity mattered",
        body: "Unlike one-off work, this required building trust and process that could survive year over year. The goal was not just to run the event once, but to make each edition stronger.",
      },
      {
        eyebrow: "Approach",
        title: "How the system was run",
        body: "I helped coordinate sponsors, operations, and on-ground teams so decisions stayed aligned. The structure needed to stay flexible enough to handle live event surprises without breaking the experience.",
        bullets: [
          "Sponsor and partner coordination",
          "Operations planning and live issue handling",
          "Cross-team communication during the event",
        ],
      },
      {
        eyebrow: "Outcome",
        title: "What it shows",
        body: "Zealicon is evidence that my work is not limited to screens. I can operate in environments where coordination, timing, and leadership all matter at once.",
      },
    ],
    links: [{ label: "Event archive", href: "https://zealicon23.vercel.app/" }],
  },
  {
    slug: "future-tech-summit",
    title: "Future Tech Summit",
    description:
      "Managed JSS Step's summit with a crowd of notable VCs, HNIs and investors. Led a team of 30+ members to manage the professional event end-to-end.",
    image: "/techsummit.jpg",
    tech: ["Public Speaking", "Volunteering", "Security", "Leadership"],
    summary:
      "A professional event operations project focused on stakeholder coordination, calm leadership, and team alignment.",
    metrics: [
      { label: "Team", value: "30+" },
      { label: "Audience", value: "VCs + HNIs" },
      { label: "Scope", value: "End-to-end" },
    ],
    detailSections: [
      {
        eyebrow: "Scope",
        title: "What had to be managed",
        body: "The summit needed polished execution for a professional audience, which meant making operations feel invisible while keeping the event experience reliable.",
      },
      {
        eyebrow: "Outcome",
        title: "What this work shows",
        body: "It demonstrates that I can coordinate people, timing, and expectations in a setting where professionalism and precision matter.",
      },
    ],
  },
  {
    slug: "motogp-bharat",
    title: "MotoGP Bharat",
    description:
      "Managed India's first ever MotoGP event with a premium crowd of 120,000+.",
    image: "/motogp.jpg",
    tech: [
      "Public Speaking",
      "Quick thinking",
      "Security",
      "Conflict resolve",
      "Leadership",
    ],
    summary:
      "A high-stakes operations story centered on live coordination, security awareness, and calm execution at scale.",
    metrics: [
      { label: "Audience", value: "120,000+" },
      { label: "Event type", value: "Motorsport" },
      { label: "Result", value: "Zero incidents" },
    ],
    detailSections: [
      {
        eyebrow: "Context",
        title: "What made it difficult",
        body: "The event sat at the intersection of scale, public safety, and operational precision. Every decision had to work in real time with very little room for error.",
      },
      {
        eyebrow: "Approach",
        title: "How I contributed",
        body: "I focused on staying composed, communicating clearly, and adapting fast when conditions shifted. The work was less about one big moment and more about consistent judgment across the day.",
        bullets: [
          "Live coordination with multiple stakeholders",
          "Security awareness and crowd flow support",
          "Rapid issue resolution under pressure",
        ],
      },
      {
        eyebrow: "Outcome",
        title: "What it reinforced",
        body: "The experience sharpened my ability to operate in high-pressure environments where execution quality matters more than flash.",
      },
    ],
    links: [{ label: "Event reference", href: "https://www.indiamotogp.com/" }],
  },
];

export const experiences: ExperienceContent[] = [
  {
    slug: "jee-academy",
    id: 1,
    title: "Physics Teacher",
    company: "JEE Academy.",
    period: "2022",
    description:
      "Taught Physics concepts for kids of intermediate school to prepare them for JEE",
    summary:
      "An early teaching role that built my communication discipline and ability to simplify technical concepts.",
    metrics: [
      { label: "Type", value: "Teaching" },
      { label: "Focus", value: "Clarity" },
    ],
    detailSections: [
      {
        eyebrow: "Role",
        title: "What I learned",
        body: "Teaching forced me to explain concepts in a way that is structured, practical, and easy to follow. That habit has carried into how I present product and technical ideas.",
      },
    ],
  },
  {
    slug: "amulya-institute",
    id: 2,
    title: "Physics Tutor",
    company: "Amulya Institute",
    period: "2022",
    description:
      "Built curriculum to gather interest of highschool students in physics and turn them passionate for learning.",
    summary:
      "A curriculum-building role where I learned how structure and motivation change how people engage with a subject.",
    metrics: [
      { label: "Type", value: "Tutoring" },
      { label: "Focus", value: "Curriculum" },
    ],
    detailSections: [
      {
        eyebrow: "Role",
        title: "What I practiced",
        body: "I worked on designing a progression that made the subject feel approachable. The task was not only to teach content, but to build curiosity and momentum.",
      },
    ],
  },
  {
    slug: "tba-the-badnaam-adda",
    id: 3,
    title: "Executive Marketing Lead",
    company: "TBA- The Badnaam Adda",
    period: "2023",
    description:
      "HoReCa | Developed marketing leads and promotional relationship with different companies and colleges.",
    summary:
      "A marketing role centered on outreach, relationship building, and collaboration across institutions.",
    metrics: [
      { label: "Type", value: "Marketing" },
      { label: "Focus", value: "Outreach" },
    ],
    detailSections: [
      {
        eyebrow: "Role",
        title: "What I was responsible for",
        body: "The work involved identifying opportunities, developing leads, and keeping the relationship motion steady so campaigns could actually convert into results.",
      },
    ],
  },
  {
    slug: "the-hoomies",
    id: 4,
    title: "Founding Operations Member",
    company: "The Hoomies",
    period: "2023",
    description:
      "Built connections, overlooked operations and multiple departments and dealt with public interactions",
    summary:
      "An early operations role that strengthened my ability to coordinate across departments and handle public-facing work.",
    metrics: [
      { label: "Type", value: "Operations" },
      { label: "Focus", value: "Coordination" },
    ],
    detailSections: [
      {
        eyebrow: "Role",
        title: "What the job required",
        body: "I had to stay close to multiple departments while keeping the moving parts aligned. That meant balancing communication, trust, and practical execution.",
      },
    ],
  },
  {
    slug: "careercrushlabs",
    id: 5,
    title: "React Developer & Product Management Intern",
    company: "CareerCrushLabs",
    period: "2025",
    description:
      "Collaborated with multifunctional teams to build initial web platform and functionalities. Learned and applied Product Management to user/market research and manage the dev team.",
    summary:
      "An internship where I combined frontend execution with product thinking and team coordination.",
    metrics: [
      { label: "Type", value: "Internship" },
      { label: "Focus", value: "Product + Frontend" },
    ],
    detailSections: [
      {
        eyebrow: "Role",
        title: "What I contributed",
        body: "I worked across product and development, which meant translating research and priorities into a usable interface and helping the team stay aligned.",
      },
    ],
  },
  {
    slug: "solytics-foundation",
    id: 6,
    title: "FrontEnd Intern",
    company: "Solytics Foundation",
    period: "2025",
    description:
      "Learned the working ways of MNC and worked on leading class software; NIMBUS UNO. Expertised in APIs, bug fixing and remote teamwork.",
    summary:
      "A frontend internship that strengthened my debugging, API integration, and remote collaboration skills.",
    metrics: [
      { label: "Type", value: "Internship" },
      { label: "Focus", value: "Frontend" },
    ],
    detailSections: [
      {
        eyebrow: "Role",
        title: "What I got better at",
        body: "The role sharpened my ability to work in a structured environment, resolve issues quickly, and deliver with a team that operated remotely.",
      },
    ],
  },
];
