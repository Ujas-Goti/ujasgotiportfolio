import hackhaywardLogo from "./assets/hackhayward_new.jpeg";
import gdgLogo from "./assets/gdg_logo.png";
import headstarterLogo from "./assets/headstarter.png";
import kitLogo from "./assets/KIT.jpeg";

export const name = "Ujas Goti";

export const contact = {
  email: "ujaskgoti@gmail.com",
  linkedin: "https://www.linkedin.com/in/ujas-goti/",
  github: "https://github.com/Ujas-Goti",
  site: "https://www.ujasgoti.dev/",
};

export const availability = "Open to relocation · Available January 2027";

export const intro = `I graduated from Cal State East Bay in December 2026 with a B.S. in Computer Science. I work across backend, full stack, and AI: APIs and databases, web apps, LLMs, and neural networks. I was president of GDG on Campus at CSUEB and co-founded HackHayward.`;

export const techStack = {
  languages: ["Python", "Java", "C#", "TypeScript", "JavaScript", "SQL", "C++ (coursework)"],
  backend: ["FastAPI", "Flask", "Express", "gRPC", "PostgreSQL", "MySQL", "MongoDB", "pgvector", "Redis", "Kafka", "PHP", "Prisma"],
  ai: ["PyTorch", "RAG", "embeddings", "OpenAI API", "Gemini API", "Claude API", "Hugging Face", "Google ADK", "Cursor"],
  frontend: ["React", "Next.js", "Tailwind"],
  observability: ["Sentry", "Prometheus", "Grafana", "OpenTelemetry"],
  infrastructure: ["Docker", "Kubernetes", "Linux", "GitHub Actions", "CI/CD"],
};

export const experiences = [
  {
    role: "Python Backend Engineer (Contract)",
    company: "NEU Infotech",
    duration: "June 2025 – May 2026",
    location: "Remote",
    points: [
      "Built Python services and REST APIs on PostgreSQL, including the tables and queries those endpoints used.",
      "Moved background work to Kafka so failed jobs retry instead of getting dropped.",
      "Deployed the services with Docker and Kubernetes, and ran API and database tests before release.",
    ],
  },
  {
    role: "Software Engineering Fellow",
    company: "Headstarter AI",
    duration: "July 2024 – September 2024",
    location: "San Francisco, CA (Hybrid)",
    icon: headstarterLogo,
    points: [
      "Shipped 8+ features in Python, Java, and JavaScript across Agile sprints, with 20+ code reviews and CI passing before merge.",
      "Wrote unit, integration, and regression tests in a Git-based CI workflow to keep releases stable.",
      "Tracked accuracy and latency on Claude and Gemini integrations and caught regressions before release.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "KIT Solutions",
    duration: "June 2022 – August 2022",
    location: "India (Remote)",
    icon: kitLogo,
    points: [
      "Built 5+ REST APIs in Java and Python against SQL databases and documented JSON contracts for other services.",
      "Used logs, API paths, and automated API tests to find staging defects and fix them before release.",
    ],
  },
];

export const projects = [
  {
    title: "Cross-Agent Shared Memory",
    when: "January 2026 – February 2026",
    stack: "Python, FastAPI, PostgreSQL, pgvector, Docker Compose",
    summary:
      "A service where agents in the same project save memories and search them later.",
    points: [
      "Search runs on pgvector with an HNSW index and ranks by similarity (70%), importance (20%), and recency (10%).",
      "A new memory gets linked to older ones it contradicts or replaces. Rules label the link first. gpt-4o-mini can relabel, and the rule labels stay if that call fails.",
      "Updates carry a version number, so two writers can't overwrite each other. The stale write gets a 409. API keys are hashed with Argon2.",
    ],
    git: "https://github.com/Ujas-Goti/Cross-Agent-Shared-Memory",
    technologies: ["FastAPI", "PostgreSQL", "pgvector", "Argon2"],
  },
  {
    title: "Event-Driven Trading Platform",
    when: "June 2025 – November 2025",
    stack: "Python, Kafka, Redis, PyTorch",
    summary: "Ingestion, retries, and a way to check strategies after trading costs.",
    points: [
      "Kafka, Redis, and data-provider calls retry with exponential backoff, from 0.25s up to 8s.",
      "The pipeline was reconnecting for every symbol. Reusing the clients and batching publishes raised ingestion throughput by 35%.",
      "Backtested 69 strategies after spread, commission, and slippage, using walk-forward folds.",
    ],
    git: "https://github.com/Ujas-Goti/event-driven-trading-bot",
    technologies: ["Kafka", "Redis", "PyTorch", "Python"],
  },
  {
    title: "STEM — Model Lineage Explorer",
    when: "August 2026",
    stack: "TypeScript, React, Next.js, Cypher",
    summary: "A live catalog for searching models and seeing what each one was built on.",
    points: [
      "Shipped on Vercel. People can search models, compare them, and browse how they relate.",
      "Cypher queries cover ancestry up to 6 hops and shortest paths up to 5 hops, across about 126 nodes and 271 relationships.",
    ],
    git: "https://github.com/Ujas-Goti/stem",
    live: "https://stem-omega.vercel.app/",
    technologies: ["Next.js", "React", "TypeScript", "Cypher"],
  },
  {
    title: "Trading Strategy Intelligence Engine",
    when: "September 2026 – October 2026",
    stack: "Python, PyTorch, Unsloth, QLoRA, Ollama",
    summary: "A personal project for asking questions about trading strategies, with the numbers computed in code.",
    points: [
      "Answers come from retrieval over the strategy documents, not from what the model remembers.",
      "Fine-tuned an open-weight model with Unsloth and QLoRA, then exported GGUF so it runs locally in Ollama.",
      "Indicator signals are computed in code and backtested on historical prices for return and drawdown.",
    ],
    technologies: ["Unsloth", "QLoRA", "Ollama", "PyTorch"],
  },
  {
    title: "TCP Communications System",
    when: "September 2025 – December 2025",
    stack: "Java, TCP sockets",
    summary: "A class project: a chat server that handles several clients at once.",
    points: [
      "Group project. Each client gets its own thread, and shared state such as online users sits in concurrent maps.",
      "Worked on sessions and file logging. A second login for the same user is blocked, and a private chat reuses one session.",
    ],
    git: "https://github.com/Ujas-Goti/CS401_Group-4_Communications_System",
    technologies: ["Java", "TCP", "Concurrency"],
  },
  {
    title: "Loadout",
    when: "CS 351",
    stack: "React, Vite, Bootstrap",
    summary: "A storefront for gaming gear. I used Cursor for setup and boilerplate, then changed the shop, products, and cart myself.",
    points: [
      "React store with product browsing, a cart, and account checks. No store theme. Bootstrap for layout.",
    ],
    git: "https://github.com/Ujas-Goti/Loadout",
    technologies: ["React", "Vite", "Bootstrap"],
  },
  {
    title: "AI Agent Automation Tool",
    when: "Personal project",
    stack: "Python, Flask, Gemini",
    summary: "A Flask app that answers questions from documents by retrieving matching text first.",
    points: [
      "It pulls matching chunks from the documents, then sends those to Gemini for the answer.",
    ],
    git: "https://github.com/Ujas-Goti/AI-agent-tool",
    technologies: ["Python", "Flask", "Gemini"],
  },
  {
    title: "Google ADK Experiments",
    when: "2025",
    stack: "Python, Google ADK, Gemini",
    summary: "Small experiments with Google's Agent Development Kit, from the same material I later taught in the campus workshop.",
    points: [
      "Agent setup, Gemini calls, and tool use. These are exercises, not a production agent.",
    ],
    git: "https://github.com/Ujas-Goti/GoogleADK",
    technologies: ["Python", "Google ADK", "Gemini"],
  },
  {
    title: "HackHayward Website",
    when: "2024 – 2025",
    stack: "React",
    summary: "The site for the hackathon: schedule, sponsors, and event info.",
    points: ["Live at hackhayward.org."],
    git: "https://github.com/Ujas-Goti/HackHayward-Website",
    live: "https://www.hackhayward.org/",
    technologies: ["React"],
  },
  {
    title: "Ethical Dilemma Simulator",
    when: "CS 311",
    stack: "C#, ASP.NET Core Razor Pages",
    summary: "A class project with Nidhi Prajapati. Ten moral scenarios, three choices each, then a chart of the result.",
    points: [
      "Each choice moves honesty and empathy scores. At the end a Google pie chart shows the mix.",
    ],
    git: "https://github.com/Ujas-Goti/DilemmaSimWeb",
    technologies: ["C#", "ASP.NET", "Razor Pages"],
  },
  {
    title: "Weaviate retrieval exercises",
    when: "2025",
    stack: "Python, Weaviate",
    summary: "Exercises from Restack's curriculum: embeddings, semantic search, and retrieval.",
    points: ["Vector search practice, not a shipped product."],
    git: "https://github.com/Ujas-Goti/restack_weaviate_curriculum",
    technologies: ["Python", "Weaviate"],
  },
  {
    title: "COVID-19 vaccine registration",
    when: "Diploma",
    stack: "PHP, MySQL",
    summary: "A registration site for patients and vaccine centers: sign-up, login, and dose history.",
    points: ["Separate pages for patients, centers, and an admin."],
    git: "https://github.com/Ujas-Goti/Diploma_PHP_MiniProject_COVID19_Vaccine_Registration_Site",
    technologies: ["PHP", "MySQL"],
  },
  {
    title: "Realtime attendance manager",
    when: "Diploma",
    stack: "Java, Android, Firebase",
    summary: "An Android app for taking attendance and syncing it with Firebase.",
    points: ["Class lists and live updates from Firebase."],
    git: "https://github.com/Ujas-Goti/Diploma_Android_Realtime_Attendance_Manager",
    technologies: ["Java", "Android", "Firebase"],
  },
  {
    title: "PcBuild.com",
    when: "Diploma",
    stack: "ASP.NET, C#",
    summary: "A small site for picking PC parts and seeing a running price.",
    points: ["Part lists and a total that updates as you add components."],
    git: "https://github.com/Ujas-Goti/Diploma-Mini-Project-PcBuild.com",
    technologies: ["C#", "ASP.NET"],
  },
  {
    title: "Dropout Analyzer",
    when: "Diploma final year",
    stack: "ASP.NET, C#, SQL Server",
    summary: "A diploma project that reads student records and charts who is at risk of dropping out.",
    points: ["Full-stack school project in C# and ASP.NET, with the charts on SQL Server."],
    git: "https://github.com/Ujas-Goti/Diploma-Final-Year-Project",
    technologies: ["C#", "ASP.NET", "SQL Server"],
  },
  {
    title: "SammiCart",
    when: "Next.js, Prisma, MySQL",
    stack: "TypeScript, Next.js, Prisma, MySQL",
    summary: "A wholesale marketplace. Store managers order from a catalog. Vendors mark those orders processed.",
    points: ["Guests can browse and cannot order. Payments and email are demo-only. Placing an order still writes a real order row."],
    git: "https://github.com/Ujas-Goti/Store",
    technologies: ["Next.js", "Prisma", "MySQL", "TypeScript"],
  },
  {
    title: "Smart Code Checker",
    when: "CS 351 lab",
    stack: "Python, Vertex AI, web frontend",
    summary: "Paste or upload code and the page sends it to a Vertex AI agent, then shows the notes that come back.",
    points: ["The repo is private. The agent itself is a Google Agent Development Kit lab deployed to Vertex."],
    technologies: ["Python", "Vertex AI", "Google ADK"],
  },
  {
    title: "This portfolio",
    when: "2026",
    stack: "React, Tailwind",
    summary: "The site you are on. React and Tailwind, deployed on Vercel.",
    points: ["ujasgoti.dev"],
    git: "https://github.com/Ujas-Goti/ujasgotiportfolio",
    live: "https://www.ujasgoti.dev/",
    technologies: ["React", "Tailwind"],
  },
];

export const workshops = [
  {
    title: "GMIS CAHSI Machine Learning Workshop",
    org: "GDG on Campus, CSUEB",
    date: "September 16–19, 2026",
    points: [
      "Co-led a hands-on Gemini workshop at the GMIS CAHSI conference in Albuquerque for 500 attendees.",
      "Taught it with Dr. Lynne Grewe, Nidhi Prajapati, Chanpreet Singh, Shane Reyes, and Sarmad Habib.",
    ],
  },
  {
    title: "Mastering Google ADK: From Concept to Production",
    org: "GDG on Campus, CSUEB",
    date: "September 8, 2026",
    points: [
      "Taught this session myself at the CORE on campus. 40 people came.",
      "Hands-on: build an application with Google's Agent Development Kit, from the idea to something you can run.",
    ],
  },
  {
    title: "Introduction to Google ADK",
    org: "GDG on Campus, CSUEB",
    date: "November 2025",
    points: [
      "Taught 20+ students across 7 sessions on building agents with Google's Agent Development Kit and the Gemini API.",
      "Covered workflow agents, tool use, and getting an agent running from a Gemini key.",
    ],
  },
  {
    title: "Machine learning with TensorFlow",
    org: "CAHSI GMIS 2025, with Dr. Lynne Grewe",
    date: "October 2025",
    points: [
      "Co-taught a TensorFlow and Colab session on image classification for 200+ attendees.",
    ],
  },
];

export const leadership = [
  {
    role: "Co President",
    company: "GDG on Campus, CSUEB",
    duration: "September 2026 – December 2026",
    location: "Hayward, CA",
    icon: gdgLogo,
    url: "https://gdg.community.dev/gdg-on-campus-california-state-university-east-bay-hayward-united-states/",
    points: [],
  },
  {
    role: "President / Lead",
    company: "GDG on Campus, CSUEB",
    duration: "June 2024 – August 2026",
    location: "Hayward, CA (Hybrid)",
    icon: gdgLogo,
    url: "https://gdg.community.dev/gdg-on-campus-california-state-university-east-bay-hayward-united-states/",
    points: [
      "Organized hands-on workshops on Google Gemini, Vertex AI, and agentic AI tooling, reaching 100+ students across CSUEB's CS department.",
      "Secured industry speaker and sponsor partnerships by direct-pitching engineers and founders at Google, AWS, and Bay Area companies.",
      "Grew the active community from 300 to 580+ members in under a year by running hands-on build sessions over passive lectures.",
      "Managed 4 team leads across Technical, Finance, Operations, and Marketing, driving weekly syncs and quarterly planning.",
    ],
  },
  {
    role: "Co-Founder, Co-President",
    company: "HackHayward",
    duration: "June 2025 – December 2026",
    location: "Hayward, CA (On-site)",
    icon: hackhaywardLogo,
    url: "https://www.hackhayward.org/",
    points: [
      "Leading HackHayward's second annual hackathon, overseeing Technical, Marketing, Logistics and Operations, and Outreach teams.",
    ],
  },
  {
    role: "Co-Founder, Vice President",
    company: "HackHayward",
    duration: "June 2024 – June 2025",
    location: "Hayward, CA (Hybrid)",
    icon: hackhaywardLogo,
    url: "https://www.hackhayward.org/",
    points: [
      "Co-founded HackHayward, a nonprofit leveraging cloud computing, AI, and software development to help students collaboratively solve real-world problems.",
      "Secured $18K in funding for HackHayward 2025, building partnerships with Google, AWS, Groq, and Perplexity AI from zero.",
      "Coordinated 11 judges and 2 keynote speakers and delivered a 200+ person hackathon, the organization's inaugural event.",
      "Built the first sponsor pipeline by cold outreach to tech companies, converting early conversations into paid partnerships.",
      "Ran logistics across the venue, food, sponsor booths, and participant check-in for the inaugural 200+ attendee event.",
    ],
  },
];

export const education = [
  {
    name: "California State University, East Bay",
    place: "Hayward, CA",
    dates: "January 2023 – December 2026",
    degree: "B.S. Computer Science",
    gpa: "GPA 3.56 / 4.0",
    note: "Data structures, object-oriented design, operating systems, databases.",
  },
  {
    name: "Gujarat Technological University",
    place: "Gujarat, India",
    dates: "August 2019 – May 2022",
    degree: "Diploma in Information Technology",
    gpa: "GPA 9.8 / 10",
  },
];

export const certifications = [
  {
    title: "AI Literacy",
    issuer: "IBM SkillsBuild",
    date: "November 26, 2026",
    file: `${process.env.PUBLIC_URL}/AI-Literacy-IBM-SkillsBuild.pdf`,
    verify: "https://www.credly.com/go/aLu5bMpv",
  },
  {
    title: "Introduction to Generative AI Learning Path",
    issuer: "Google Cloud",
    date: "August 2024",
    verify: "https://www.coursera.org/account/accomplishments/specialization/FIFZR0TGWWLV",
    courses: [
      "Introduction to Generative AI",
      "Introduction to Large Language Models",
      "Introduction to Responsible AI",
      "Responsible AI: Applying AI Principles with Google Cloud",
    ],
  },
];
