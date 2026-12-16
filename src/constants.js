import hackhaywardLogo from "./assets/hackhayward_new.jpeg";
import gdgLogo from "./assets/gdg_logo.png";
import headstarterLogo from "./assets/headstarter.png";
import kitLogo from "./assets/KIT.jpeg";

export const name = "Ujas Goti";

export const contact = {
  phoneUS: "+1 510 453 7948",
  phoneIN: "+91 97274 01954",
  email: "ujaskgoti@gmail.com",
  linkedin: "https://www.linkedin.com/in/ujas-goti/",
  github: "https://github.com/Ujas-Goti",
  site: "https://www.ujasgoti.dev/",
};

export const availability = "Open to relocation · Available January 2027";

export const intro = `I graduated from Cal State East Bay in December 2026 with a B.S. in Computer Science. I work across backend, full stack, and AI: APIs and databases, web apps, LLMs, and neural networks. I'm president of GDG on Campus at CSUEB and co-founded HackHayward.`;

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
    role: "Python Backend Engineer",
    company: "NEU Infotech",
    duration: "June 2025 – May 2026",
    location: "Remote",
    points: [
      "Backend engineer on a small team building a new product in stealth. Most of my work was Python services on PostgreSQL.",
      "Wrote the API endpoints and designed the tables and queries behind them.",
      "Split the backend into separate services and moved background work to Kafka, with retries for failed messages.",
      "Deployed with Docker and Kubernetes, and wrote API and database tests that ran before each release.",
    ],
  },
  {
    role: "Software Engineering Fellow",
    company: "Headstarter AI",
    duration: "July 2024 – September 2024",
    location: "Remote",
    icon: headstarterLogo,
    points: [
      "Shipped 8+ features in Java, Python, and JavaScript and went through 20+ code reviews.",
      "Wrote unit, integration, and regression tests that ran in CI.",
      "Tested Gemini and Claude API responses for accuracy and latency before each release.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "KIT Solutions",
    duration: "June 2022 – August 2022",
    location: "Surat, India",
    icon: kitLogo,
    points: [
      "Built 5+ REST APIs in Java and Python on SQL databases, with tests for each endpoint.",
      "Tracked down staging bugs from logs and failed requests, then reran the tests to confirm the fix.",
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
    title: "Online banquet booking",
    when: "PHP, MySQL",
    stack: "PHP, MySQL",
    summary: "A booking site for banquet services: accounts, bookings, and a payment flow that stays on the demo path.",
    points: ["Users book services and look up history. An admin side manages the bookings."],
    git: "https://github.com/Ujas-Goti/obbs-main",
    technologies: ["PHP", "MySQL"],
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
    title: "Student analytics dashboard",
    when: "Diploma final year",
    stack: "ASP.NET, C#, SQL Server",
    summary: "A dashboard for looking at student records, with charts on top of SQL Server.",
    points: ["Full-stack school project in C# and ASP.NET."],
    git: "https://github.com/Ujas-Goti/Diploma-Final-Year-Project",
    technologies: ["C#", "ASP.NET", "SQL Server"],
  },
  {
    title: "Cool Mugs",
    when: "CS 351, group project",
    stack: "React, Express, MongoDB Atlas, Docker",
    summary: "A mug shop with Alexia and Steven. The storefront is React. Express handles accounts, the cart, and checkout.",
    points: ["The catalog is 25 products in MongoDB. The cart is tied to the session."],
    git: "https://github.com/Ujas-Goti/cs351-project2-coolmugs",
    live: "https://coolmugs-54309975415.us-west1.run.app",
    technologies: ["React", "Express", "MongoDB", "Docker"],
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
    title: "Asha Knit",
    when: "HTML, CSS, JavaScript",
    stack: "HTML, CSS, JavaScript",
    summary: "A shop site for knit goods: bags, beads, flowers, keychains, and custom orders.",
    points: ["Static pages, a price sheet, and the usual shop policies."],
    git: "https://github.com/Ujas-Goti/Asha-Knit",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "sorry-bubu",
    when: "2026",
    stack: "HTML, CSS, JavaScript, GSAP",
    summary: "A one-page animated site, built for a phone screen.",
    points: ["Scroll animations with GSAP. Hosted on GitHub Pages."],
    git: "https://github.com/Ujas-Goti/sorry-bubu",
    live: "https://ujas-goti.github.io/sorry-bubu/",
    technologies: ["HTML", "CSS", "GSAP"],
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
    title: "Assignment desk",
    when: "CS 351 lab",
    stack: "Node.js",
    summary: "A small task list. Node serves the page and writes tasks to a JSON file.",
    points: ["The same list is also available at /api/tasks. Built in Cursor."],
    git: "https://github.com/Ujas-Goti/CS351-Lab-7.1",
    technologies: ["Node.js", "JavaScript"],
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
    title: "Introduction to Google ADK",
    org: "Google Developer Groups, CSU East Bay",
    date: "November 2025",
    points: [
      "Taught 20+ students across 7 sessions on building agents with Google's Agent Development Kit and the Gemini API.",
      "Covered workflow agents, tool use, and getting an agent running from a Gemini key.",
    ],
  },
  {
    title: "Machine learning with TensorFlow",
    org: "CAHSI GMIS 2025, with Professor Lynne Grewe",
    date: "October 2025",
    points: [
      "Co-taught a TensorFlow and Colab session on image classification for 200+ attendees.",
    ],
  },
];

export const leadership = [
  {
    role: "President",
    company: "Google Developer Groups on Campus, CSU East Bay",
    duration: "August 2024 – Present",
    location: "Hayward, CA",
    icon: gdgLogo,
    url: "https://gdg.community.dev/gdg-on-campus-california-state-university-east-bay-hayward-united-states/",
    points: [
      "Grew the chapter from 300 to 570 members and ran 11 workshops of about 40–50 people each.",
      "Taught a 7-session Google ADK workshop on building agents to 20+ students.",
      "Co-taught a TensorFlow session for 200+ attendees at CAHSI GMIS 2025.",
    ],
  },
  {
    role: "Co-Founder & Co-President",
    company: "HackHayward",
    duration: "June 2024 – Present",
    location: "Hayward, CA",
    icon: hackhaywardLogo,
    url: "https://www.hackhayward.org/",
    points: [
      "Raised $38,000 over two years for the hackathon.",
      "Helped run events for 200+ attendees, with 21 judges and 2 keynote speakers.",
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
    title: "Introduction to Generative AI Learning Path",
    issuer: "Google Cloud",
    date: "August 2024",
    courses: [
      "Introduction to Generative AI",
      "Introduction to Large Language Models",
      "Introduction to Responsible AI",
      "Responsible AI: Applying AI Principles with Google Cloud",
    ],
  },
];
