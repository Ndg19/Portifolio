// Single source of truth for all portfolio content.
// Edit this file to update the site. Components read everything from here.

export const profile = {
  name: "Nigussie Desalegn",
  shortName: "Nigus",
  title: "Senior Full-Stack Engineer & AI Training Specialist",
  location: "Remote, worldwide",
  email: "kingniguse81@gmail.com",
  // Put your CV at public/cv.pdf and set this to "/cv.pdf". Buttons stay hidden while empty.
  cvUrl: "",
  availability: "Available for remote contracts",
  socials: {
    github: "https://github.com/Ndg19",
    linkedin: "https://www.linkedin.com/in/nigusie-desalegn/",
  },
  intro:
    "I help AI labs train and evaluate frontier models, and I build full-stack web products for clients worldwide. Fully remote and async-first, working with teams anywhere.",
  bio: [
    "I'm a remote freelance engineer with 7 years of experience in software. Today my work sits at the meeting point of two worlds: training and evaluating large language models, and building the web products people actually use.",
    "On the AI side I design agent benchmarks, write expert prompts and reference answers, rank model outputs for RLHF and grade work against detailed rubrics for Snorkel AI, Revelo, Handshake AI, AfterQuery and other platforms.",
    "On the product side I ship with React, Node.js, TypeScript, Python and PostgreSQL. A BSc in Electrical and Computer Engineering and an MSc in Project Management mean clean code and clean delivery: clear scope, honest updates and deadlines that hold.",
  ],
};

export const stats = [
  { value: 7, suffix: "+", label: "Years in software" },
  { value: 9, suffix: "", label: "AI and freelance platforms" },
  { value: 10, suffix: "+", label: "Products shipped" },
  { value: 2, suffix: "", label: "Languages evaluated (EN, AM)" },
];

/** Platforms shown in the hero marquee (plain text, no logos). */
export const platforms = ["Snorkel AI", "Revelo", "Handshake AI", "AfterQuery", "Toloka", "Upwork", "Fiverr", "Contra", "Hubstaff"];

/** AI training capabilities: the core of the portfolio. */
export const aiExpertise = [
  {
    icon: "Terminal",
    title: "Agent Benchmark Design",
    text: "Dockerised, self-grading terminal tasks that test whether coding agents can debug, configure and ship in a real Linux shell.",
    tags: ["Docker", "Pytest", "Bash"],
  },
  {
    icon: "ThumbsUp",
    title: "RLHF Preference Ranking",
    text: "Side-by-side comparison of model responses with written rationales that teach models what a better answer looks like.",
    tags: ["Pairwise ranking", "Rationales"],
  },
  {
    icon: "PenLine",
    title: "SFT Prompt & Response Writing",
    text: "Expert-level prompts and gold-standard reference answers for coding, reasoning and technical domains.",
    tags: ["Coding", "Reasoning"],
  },
  {
    icon: "ListChecks",
    title: "Rubric Design & Grading",
    text: "Weighted, unambiguous rubrics so different graders reach the same score on the same output.",
    tags: ["Rubrics", "Calibration"],
  },
  {
    icon: "FlaskConical",
    title: "Research Reproduction Tasks",
    text: "ML papers broken into verifiable milestones so research agents are scored step by step, not just pass or fail.",
    tags: ["ML papers", "PyTorch"],
  },
  {
    icon: "Code2",
    title: "Code Review of Model Output",
    text: "Line-by-line review of AI-written code for correctness, security, style and edge cases.",
    tags: ["Python", "JavaScript", "SQL"],
  },
  {
    icon: "Languages",
    title: "Amharic & English Evaluation",
    text: "Native Amharic and C1/C2 English for multilingual evaluation, translation quality and cultural accuracy checks.",
    tags: ["Multilingual", "Localisation"],
  },
  {
    icon: "ShieldCheck",
    title: "Data Annotation & QA",
    text: "High-volume labelling and multi-stage quality review on strict guidelines and tight deadlines.",
    tags: ["Annotation", "QA"],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  type: string;
  ai: boolean;
  bullets: string[];
  stack: string[];
};

// All roles are freelance or contract, fully remote.
export const experience: Experience[] = [
  {
    company: "Snorkel AI",
    role: "Expert Contributor, AI Training & Evaluation",
    period: "Since 2025",
    type: "Contract, remote",
    ai: true,
    bullets: [
      "Build terminal-based tasks that test whether AI coding agents can solve real engineering problems in a Linux shell.",
      "Author research-paper reproduction tasks with detailed grading rubrics for ML research agents.",
      "Write expert prompts, reference answers and critiques that feed directly into model training.",
    ],
    stack: ["Python", "Bash", "Docker", "LLM Eval"],
  },
  {
    company: "Revelo",
    role: "Terminal Benchmark Engineer",
    period: "2025",
    type: "Contract, remote",
    ai: true,
    bullets: [
      "Designed Dockerised, self-verifying shell tasks for a frontier AI lab's agent benchmark.",
      "Wrote reference solutions and automated test suites so every task grades itself objectively.",
      "Calibrated difficulty so tasks clearly separate strong agents from weak ones.",
    ],
    stack: ["Linux", "Docker", "Pytest", "Bash"],
  },
  {
    company: "Handshake AI",
    role: "AI Evaluation Specialist",
    period: "Since 2025",
    type: "Contract, remote",
    ai: true,
    bullets: [
      "Create and review benchmark-style tasks that probe model reasoning on software engineering problems.",
      "Score model outputs against rubrics and write clear rationales that improve future model behaviour.",
    ],
    stack: ["Evaluation", "Rubrics", "Python"],
  },
  {
    company: "AfterQuery and Toloka",
    role: "ML Training & Data Contributor",
    period: "2024 to 2025",
    type: "Freelance, remote",
    ai: true,
    bullets: [
      "Produced RLHF preference data, code reviews and annotated datasets for machine learning pipelines.",
      "Passed multi-stage QA on high-volume work with tight turnaround times.",
    ],
    stack: ["RLHF", "Annotation", "Code Review"],
  },
  {
    company: "Upwork, Fiverr and Contra",
    role: "Freelance Full-Stack Developer",
    period: "Since 2022",
    type: "Freelance, remote",
    ai: false,
    bullets: [
      "Build MERN and PostgreSQL web apps end to end: data model, REST API, auth, responsive UI and deployment.",
      "Deliver dashboards, document systems and storefronts for clients across time zones.",
      "Own the whole engagement: scoping, estimates, weekly demos and post-launch support.",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
];

export const education = [
  { period: "2025", degree: "Full-Stack Application Development (EQF L5)", institution: "Evangadi Tech" },
  { period: "2019 to 2020", degree: "MSc, Project Management", institution: "Lunar International College" },
  { period: "2014 to 2018", degree: "BSc, Electrical & Computer Engineering", institution: "Bahir Dar University" },
];

export const services = [
  {
    icon: "Gauge",
    title: "LLM Evaluation & RLHF",
    description: "Benchmark tasks, rubrics, preference data and expert reviews for teams training and testing models.",
  },
  {
    icon: "Layers",
    title: "Full-Stack Web Apps",
    description: "From database schema to polished React UI. Fast, secure apps with clean APIs and Docker deployments.",
  },
  {
    icon: "Brain",
    title: "AI Features in Your Product",
    description: "Chatbots, retrieval and AI assistants wired into your app, with evaluation built in from day one.",
  },
  {
    icon: "Smartphone",
    title: "Mobile Apps",
    description: "Cross-platform iOS and Android apps with React Native, Expo or Flutter, sharing one API with your web app.",
  },
  {
    icon: "LayoutDashboard",
    title: "Dashboards & Internal Tools",
    description: "Admin panels, document systems and data dashboards that replace spreadsheets and paperwork.",
  },
  {
    icon: "Rocket",
    title: "MVPs for Startups",
    description: "Idea to launch in weeks: tightly scoped, shipped in small steps, built to grow.",
  },
];

export const process = [
  { step: "01", title: "Discover", text: "A short call to understand the goal, users and constraints. You get a clear scope and estimate." },
  { step: "02", title: "Plan", text: "Architecture, data model and UI direction agreed up front, so there are no surprises later." },
  { step: "03", title: "Build in the open", text: "Weekly demos and written async updates. You see progress, not just promises." },
  { step: "04", title: "Ship & support", text: "Deployment, handover notes and post-launch fixes so your product keeps running." },
];

const ic = (name: string) => `/icons/${name}.svg`;

export const skillGroups: { title: string; skills: { name: string; icon?: string }[] }[] = [
  {
    title: "AI & Machine Learning",
    skills: [
      { name: "PyTorch", icon: ic("pytorch") },
      { name: "Hugging Face", icon: ic("huggingface") },
      { name: "NumPy", icon: ic("numpy") },
      { name: "pandas", icon: ic("pandas") },
      { name: "Jupyter", icon: ic("jupyter") },
      { name: "RLHF / DPO" },
      { name: "LLM Eval" },
      { name: "Rubrics" },
    ],
  },
  {
    title: "Frontend & Mobile",
    skills: [
      { name: "React", icon: ic("react") },
      { name: "React Native", icon: ic("react") },
      { name: "Expo", icon: ic("expo") },
      { name: "Flutter", icon: ic("flutter") },
      { name: "TypeScript", icon: ic("typescript") },
      { name: "JavaScript", icon: ic("javascript") },
      { name: "Tailwind", icon: ic("tailwindcss") },
      { name: "HTML5", icon: ic("html5") },
      { name: "CSS3", icon: ic("css3") },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Python", icon: ic("python") },
      { name: "Node.js", icon: ic("nodejs") },
      { name: "Express", icon: ic("express") },
      { name: "REST APIs", icon: ic("openapiinitiative") },
      { name: "Pytest", icon: ic("pytest") },
      { name: "Bash", icon: ic("bash") },
    ],
  },
  {
    title: "Data & DevOps",
    skills: [
      { name: "PostgreSQL", icon: ic("postgresql") },
      { name: "MongoDB", icon: ic("mongodb") },
      { name: "MySQL", icon: ic("mysql") },
      { name: "Docker", icon: ic("docker") },
      { name: "Linux", icon: ic("linux") },
      { name: "Git", icon: ic("git") },
    ],
  },
];

/** Where my work sits in a modern LLM training pipeline. */
export const aiPipeline = [
  { icon: "Database", stage: "Data", text: "Curate, clean and annotate datasets with pandas and strict QA.", mine: true },
  { icon: "PenLine", stage: "SFT", text: "Expert prompts and gold answers for supervised fine-tuning.", mine: true },
  { icon: "Scale", stage: "Preference", text: "Pairwise rankings and rationales that train reward models.", mine: true },
  { icon: "Cpu", stage: "RLHF / DPO", text: "Preference data drives PPO or DPO optimisation in PyTorch.", mine: false },
  { icon: "Gauge", stage: "Evaluation", text: "Agent benchmarks, rubrics and paper reproductions that measure progress.", mine: true },
];

export type Project = {
  title: string;
  tagline: string;
  category: "AI Training" | "Full-Stack" | "Frontend";
  /** Cover image in /public/images. */
  image: string;
  /** "cover" fills the frame; "contain" keeps small logos sharp on a solid background. */
  fit?: "cover" | "contain";
  /** Background colour behind a "contain" image. */
  bg?: string;
  /** Focus point for "cover" images, e.g. "top". */
  position?: string;
  /** Live demo URL. Projects without one show "Private / NDA". */
  link?: string;
  scenario: { challenge: string; solution: string; outcome: string };
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "Agent Terminal Benchmark",
    tagline: "Real-world shell tasks that test AI coding agents",
    category: "AI Training",
    image: "/images/agent-terminal.webp", position: "top left",
    scenario: {
      challenge:
        "An AI lab needed realistic, objectively gradable tasks to measure whether coding agents can actually work inside a Linux terminal, not just write snippets.",
      solution:
        "I designed Dockerised environments with broken builds, misconfigured services and data-wrangling jobs. Each one ships with a reference solution and a hidden test suite that grades the agent automatically.",
      outcome:
        "Review-ready tasks with zero manual grading, calibrated so stronger agents score measurably higher than weaker ones.",
    },
    stack: ["Docker", "Bash", "Python", "Pytest"],
  },
  {
    title: "ML Paper Reproduction",
    tagline: "Can an AI agent replicate published research?",
    category: "AI Training",
    image: "/images/paper-repro.webp", position: "top left",
    scenario: {
      challenge:
        "Evaluating research agents needs tasks where the right answer is a reproduced experiment, which is hard to specify and harder to grade fairly.",
      solution:
        "I broke ML papers into verifiable milestones (environment setup, data pipeline, training run, key result) and wrote a weighted rubric for each.",
      outcome: "Fine-grained scoring that shows exactly where an agent succeeds or stalls, instead of a single pass or fail.",
    },
    stack: ["Python", "PyTorch", "Rubric Design"],
  },
  {
    title: "Document Management System",
    tagline: "One secure home for an organisation's files",
    category: "Full-Stack",
    image: "/images/dms.webp", position: "center 20%",
    scenario: {
      challenge:
        "A client team was losing time hunting through shared drives and email attachments, with no idea who changed what or which version was current.",
      solution:
        "A full-stack DMS with role-based access, folder hierarchies, version history, search and an audit trail, built on React, Node.js and PostgreSQL.",
      outcome: "Documents are found in seconds, every change is traceable, and permissions match the organisation's real structure.",
    },
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  {
    title: "Evangadi Forum",
    tagline: "Q&A community for a developer bootcamp",
    category: "Full-Stack",
    image: "/images/evangadi.webp", fit: "contain", bg: "#000000",
    link: "https://evangadiforumapp.netlify.app/",
    scenario: {
      challenge: "Bootcamp students needed one place to ask questions and learn from each other outside class hours.",
      solution: "A Q&A forum with secure sign-up, question threads and answers, backed by an Express REST API and MySQL.",
      outcome: "A searchable knowledge base that grows with every cohort instead of disappearing into chat history.",
    },
    stack: ["React", "Express", "MySQL"],
  },
  {
    title: "E-commerce Storefront",
    tagline: "Amazon-style shop with cart and auth",
    category: "Full-Stack",
    image: "/images/amazon.webp",
    link: "https://nigusieamaclone.netlify.app/",
    scenario: {
      challenge: "Show a production-style shopping flow end to end: browse, add to cart, sign in and order.",
      solution: "React storefront with product catalogue, persistent cart, Firebase authentication and order history.",
      outcome: "A complete, deployed commerce flow that mirrors what small online shops need on day one.",
    },
    stack: ["React", "Firebase"],
  },
  {
    title: "Streaming Platform UI",
    tagline: "Netflix-style browsing on live movie data",
    category: "Frontend",
    image: "/images/netflix.webp",
    link: "https://netflix-clone-2025-z4hh.vercel.app/",
    scenario: {
      challenge: "Recreate a media-rich streaming experience that stays smooth while loading lots of images and data.",
      solution: "Category rows and trailers driven by the TMDB API, with lazy-loaded artwork and responsive layouts.",
      outcome: "A fast, familiar browsing experience on phone, tablet and desktop.",
    },
    stack: ["React", "TMDB API"],
  },
  {
    title: "Product Landing Page",
    tagline: "Apple-style marketing site rebuilt in React",
    category: "Frontend",
    image: "/images/apple.webp", fit: "contain", bg: "#e9e9e9",
    link: "https://nigusereactapple.vercel.app/",
    scenario: {
      challenge: "Match a world-class marketing site's polish: spacing, typography and scroll-driven motion.",
      solution: "Component-based React rebuild with responsive grids and GSAP scroll animations.",
      outcome: "A near pixel-perfect page that shows attention to detail at the design level.",
    },
    stack: ["React", "GSAP"],
  },
];

/** Highlights the 3D globe tours through, one at a time. */
export const globeHighlights: { kind: "AI" | "Skill" | "Experience"; label: string; text: string }[] = [
  { kind: "AI", label: "RLHF / DPO", text: "Preference rankings and rationales that teach models what a better answer looks like." },
  { kind: "Skill", label: "React + TypeScript", text: "Production web apps, from data model to polished, accessible UI." },
  { kind: "AI", label: "Agent benchmarks", text: "Dockerised terminal tasks that test whether coding agents can really ship." },
  { kind: "Experience", label: "7+ years", text: "Building and shipping software for clients, startups and public institutions." },
  { kind: "AI", label: "PyTorch", text: "Reading, running and debugging training code while grading and reproducing ML work." },
  { kind: "Skill", label: "Mobile apps", text: "iOS and Android with React Native, Expo and Flutter." },
  { kind: "AI", label: "Paper reproduction", text: "ML papers broken into milestones a research agent can be scored on." },
  { kind: "Skill", label: "Node + Python APIs", text: "REST APIs, PostgreSQL and Docker deployments that stay fast and secure." },
  { kind: "Experience", label: "AI training since 2024", text: "Trusted by AI labs and data platforms with expert-level evaluation work." },
  { kind: "AI", label: "Hugging Face", text: "Models, datasets and tokenizers for evaluation pipelines." },
  { kind: "Skill", label: "Amharic + English", text: "Native Amharic and C1/C2 English for multilingual model evaluation." },
];
