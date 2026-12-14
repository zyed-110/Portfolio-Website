export interface ProjectItem {
  id: string;
  name: string;
  kind: string;
  headline: string;
  status: string;
  architectureType: string;
  image?: string;
  coverStat?: string;
  coverLabel?: string;
  github?: string;
  problemStatement: string;
  objective: string;
  architecture: string;
  capabilities: string[];
  challenges: { challenge: string; solution: string }[];
  stack: string[];
  gallery: { src: string; caption: string }[];
}

export interface InternshipItem {
  num: string;
  when: string;
  where: string;
  company: string;
  role: string;
  sub: string;
  image: string;
  imageAlt: string;
  points: string[];
  note?: string;
  certFile?: string;
}

export interface SpotlightSystem {
  name: string;
  what: string;
  text: string;
  points: string[];
  role: string;
  year: string;
  image: string;
  imageAlt: string;
  projectIndex: number;
}

export interface CertificateItem {
  id: string;
  code: string;
  status: string;
  isHot?: boolean;
  year: string;
  kind: string;
  title: string;
  org: string;
  summary: string;
  file: string;
  diagramType: "backend" | "ml" | "ibm" | "consulting" | "ai" | "research";
}

export interface RepoKeycap {
  key: string;
  label: string;
  name: string;
  kind: string;
  language: string;
  color: string;
  highlight?: boolean;
  updated: string;
  description: string;
  url: string;
  projectIndex?: number;
}

export const PROFILE = {
  fullName: "Mohammed Zyed Aragiddi",
  shortName: "Zyed A",
  handle: "zyed-110",
  role: "AI & Software Engineer",
  city: "Bengaluru, India",
  email: "zyed7094@gmail.com",
  phone: "+91 70197 16064",
  phoneHref: "tel:+917019716064",
  whatsapp: "917019716064",
  github: "https://github.com/zyed-110",
  linkedin: "https://www.linkedin.com/in/zyed-a-18786930a/",
  instagram: "https://www.instagram.com/zyed_106/",
  naukri: "https://www.naukri.com/mnjuser/profile?id=&altresid",
  resumeFile: "./resume/Mohammed_Zyed_Aragiddi_Resume.pdf",
  portrait: "./media/zyed-portrait.jpeg",
  degree: "B.E. Computer Science & Engineering (Data Science)",
  college: "KNS Institute of Technology (VTU), Bengaluru",
  gradYear: "2022 – 2026",
  cgpa: "8.1 / 10.0",
};

export const NAV_ITEMS = [
  { id: "story", label: "About" },
  { id: "internships", label: "Experience" },
  { id: "systems", label: "Systems" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Projects" },
  { id: "wins", label: "Showcase" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export const SIGNALS_ITEMS = [
  { name: "Contriver", tag: "SWE Intern" },
  { name: "Skillfied Mentor", tag: "Data Science Intern" },
  { name: "AI Navigation", tag: "Geospatial & CV" },
  { name: "NeuroCare AI", tag: "Healthcare ML" },
  { name: "EV Assistant", tag: "Voice & Desktop AI" },
  { name: "TOYA Suite", tag: "Mobile Logistics" },
  { name: "KNSIT · VTU", tag: "8.1 CGPA · 2026" },
  { name: "IBM Data Science", tag: "Certified" },
  { name: "Deloitte Forage", tag: "Tech Consulting" },
  { name: "HP LIFE", tag: "AI Fundamentals" },
  { name: "Trigger-App", tag: "Voice Safety" },
  { name: "YOLOv8n CV", tag: "Image Detection" },
];

export const STORY_CHAPTERS = [
  {
    issue: "#01",
    title: "CSE (Data Science) at KNSIT",
    text: "B.E. in Computer Science & Engineering (Data Science) at KNS Institute of Technology (VTU), Bengaluru — 8.1 CGPA across 2022–2026.",
    go: "Go to Academics",
    href: "#academics",
  },
  {
    issue: "#02",
    title: "Software Engineering at Contriver",
    text: "Architecting modular Python & FastAPI backend services, optimizing SQL queries, and shipping in agile sprints since Feb 2026.",
    go: "Go to Experience",
    href: "#internships",
  },
  {
    issue: "#03",
    title: "Data Science at Skillfied Mentor",
    text: "Built automated cleaning pipelines, exploratory data analysis, feature engineering, and Scikit-Learn models in Bengaluru.",
    go: "Go to Experience",
    href: "#internships",
  },
  {
    issue: "#04",
    title: "AI Navigation System",
    text: "Accessible walking navigator pairing GPS telemetry, spoken commands, React Native, FastAPI, PostgreSQL, and OpenCV.",
    go: "Go to Systems",
    href: "#systems",
  },
  {
    issue: "#05",
    title: "NeuroCare AI Screening",
    text: "Clinical ML pipeline for early Parkinson's vocal biomarker prediction (94.2% confidence) and autism behavioral screening.",
    go: "Go to Projects",
    href: "#work",
  },
  {
    issue: "#06",
    title: "EV — Personal AI Assistant",
    text: "Full-duplex voice assistant with Supabase context memory, multi-model prompt routing, and Selenium/PyAutoGUI automation.",
    go: "Go to Projects",
    href: "#work",
  },
  {
    issue: "#07",
    title: "TOYA Dual-Client Mobile Suite",
    text: "On-demand water tanker delivery apps for customers and drivers with live tracking and OTP-verified delivery handoffs.",
    go: "Go to Systems",
    href: "#systems",
  },
  {
    issue: "#08",
    title: "6 Verified Certificates",
    text: "Enterprise internship certificates plus IBM, Deloitte, HP LIFE, and EBSCO certifications — all viewable & downloadable.",
    go: "Go to Certificates",
    href: "#certifications",
  },
];

export const TUNNEL_CARDS = [
  {
    kind: "image" as const,
    src: "./media/ev-1.png",
    alt: "EV Personal AI Assistant desktop interface",
    title: "EV Assistant",
    caption: "Voice & Desktop AI",
  },
  {
    kind: "image" as const,
    src: "./media/nav-1.jpeg",
    alt: "AI Navigation System route guidance screen",
    title: "AI Navigation",
    caption: "Geospatial & OpenCV",
  },
  {
    kind: "text" as const,
    num: "01",
    title: "AI & Machine Learning",
    sub: "Scikit-Learn, TensorFlow, OpenCV",
    text: "Supervised clinical screening, YOLOv8n object detection, PCA feature selection, and real-time computer vision pipelines.",
  },
  {
    kind: "image" as const,
    src: "./media/ev-2.png",
    alt: "EV Assistant multi-model speech processing",
    title: "Multi-Model Routing",
    caption: "FastAPI + WebSockets",
  },
  {
    kind: "image" as const,
    src: "./media/nav-2.jpeg",
    alt: "AI Navigation destination coordinate view",
    title: "Kalman GPS Smoothing",
    caption: "Accessible Mobility",
  },
  {
    kind: "text" as const,
    num: "02",
    title: "Backend Architecture",
    sub: "Python, FastAPI, PostgreSQL",
    text: "High-throughput REST and WebSocket services, optimized SQL query patterns, and Supabase persistent memory stores.",
  },
  {
    kind: "image" as const,
    src: "./media/ev-3.png",
    alt: "EV Assistant browser and desktop automation",
    title: "Browser & OS Automation",
    caption: "Selenium + PyAutoGUI",
  },
  {
    kind: "image" as const,
    src: "./media/nav-admin.jpeg",
    alt: "AI Navigation Admin dashboard",
    title: "Admin Coordinate Hub",
    caption: "GIS Dataset Management",
  },
  {
    kind: "text" as const,
    num: "03",
    title: "Mobile & Frontend",
    sub: "React, React Native, TypeScript",
    text: "Cross-platform mobile apps for accessible navigation and dual-sided logistics with responsive real-time telemetry.",
  },
  {
    kind: "image" as const,
    src: "./media/ev-4.png",
    alt: "EV Assistant Supabase context backend",
    title: "Persistent Memory",
    caption: "Supabase PostgreSQL",
  },
  {
    kind: "image" as const,
    src: "./media/nav-guardian.jpeg",
    alt: "AI Navigation Guardian remote telemetry",
    title: "Guardian Telemetry",
    caption: "Live Safety Tracking",
  },
  {
    kind: "text" as const,
    num: "04",
    title: "Data Science & Analytics",
    sub: "Pandas, NumPy, Power BI, Tableau",
    text: "Automated preprocessing, outlier removal, exploratory analysis, and executive visual dashboards via Streamlit & BI.",
  },
  {
    kind: "image" as const,
    src: "./media/ev-5.png",
    alt: "EV Assistant multi-task execution view",
    title: "Async Task Queues",
    caption: "Full-Duplex Control",
  },
  {
    kind: "image" as const,
    src: "./media/nav-3.jpeg",
    alt: "AI Navigation arrival estimation screen",
    title: "Turn-by-Turn Audio",
    caption: "Hands-Free Guidance",
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    num: "01",
    when: "Feb 2026 – Present",
    where: "Bengaluru, India",
    company: "Contriver",
    role: "Software Engineering Intern",
    sub: "Modular backend services & SQL throughput.",
    image: "./media/ev-4.png",
    imageAlt: "Backend architecture and persistent memory workflow",
    points: [
      "Architecting and developing modular backend services and data processing pipelines in Python and FastAPI.",
      "Writing production-grade Python and SQL query patterns to optimize data retrieval and overall system throughput.",
      "Actively participating in agile sprints, cross-functional code reviews, and software quality assurance.",
    ],
    note: "Verified internship credential · ID: CON-SE-2026.",
    certFile: "./certificates/Contriver_Internship.pdf",
  },
  {
    num: "02",
    when: "May 2025 – Jul 2025",
    where: "Bengaluru, India",
    company: "Skillfied Mentor Pvt. Ltd.",
    role: "Data Scientist Intern",
    sub: "Automated preprocessing & supervised ML.",
    image: "./media/ev-2.png",
    imageAlt: "Data science pipeline and model routing metrics",
    points: [
      "Engineered automated data preprocessing, outlier removal, and data cleaning pipelines for structured datasets.",
      "Conducted extensive exploratory data analysis (EDA) and feature engineering across raw datasets with Pandas and NumPy.",
      "Trained, tuned, and evaluated supervised machine learning models using Scikit-Learn.",
    ],
    note: "Verified internship credential · ID: SKI-DS-2025.",
    certFile: "./certificates/SkillFied_Internship.pdf",
  },
  {
    num: "03",
    when: "2022 – 2026",
    where: "Bengaluru · VTU",
    company: "KNS Institute of Technology",
    role: "Undergraduate Engineering Scholar — B.E. CSE (Data Science)",
    sub: "8.1 CGPA with applied AI & mobile systems.",
    image: "./media/nav-1.jpeg",
    imageAlt: "Applied geospatial and computer vision navigation build",
    points: [
      "Specializing in Artificial Intelligence and Data Science under Visvesvaraya Technological University (VTU).",
      "Core coursework across AI, Machine Learning, DBMS, Data Structures & Algorithms, OOP (Java), and Computer Networks.",
      "Leading practical builds in computer vision, autonomous voice agents, healthcare ML, and React Native apps.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-navigation",
    name: "AI Navigation System",
    kind: "AI / Mobile Development",
    headline: "Accessible walking navigation with GPS, voice guidance, and OpenCV obstacle detection",
    status: "STABLE RELEASE v1.0.4",
    architectureType: "Full-Stack Geospatial & Computer Vision",
    image: "./media/nav-1.jpeg",
    github: "https://github.com/zyed-110/AI-Navigation-System",
    problemStatement:
      "Visually impaired pedestrians and outdoor travelers in unfamiliar urban environments face continuous safety risks due to lack of real-time obstacle awareness, static map navigation interfaces, and reliance on complex touch gestures.",
    objective:
      "Engineer an accessible walking navigation application that integrates GPS location tracking, voice-driven turn-by-turn guidance, destination datasets, and live camera-based obstacle identification.",
    architecture:
      "Cross-platform mobile architecture built with React Native and TypeScript, interfacing with a high-throughput Python FastAPI backend. Spatial routing algorithms leverage PostgreSQL and GIS coordinate datasets while OpenCV processes live camera frames for auditory obstacle alerts.",
    capabilities: [
      "GPS-based real-time location tracking with Kalman-filter smoothing",
      "Spoken commands and responsive voice turn-by-turn guidance",
      "Curated location datasets with geographic coordinates and landmarks",
      "Camera-based obstacle and object detection using OpenCV",
      "Dedicated Guardian remote monitoring view with live telemetry",
      "Admin coordinate hub for destination dataset management",
    ],
    challenges: [
      {
        challenge:
          "Processing real-time camera frames on mobile devices while maintaining smooth GPS navigation caused CPU bottlenecks.",
        solution:
          "Decoupled visual inference with asynchronous frame sampling and background threads, offloading routing computation to FastAPI.",
      },
      {
        challenge: "Urban GPS multipath reflections caused noisy coordinate jumps and false turn prompts.",
        solution: "Applied Kalman-filter trajectory smoothing over raw latitude/longitude telemetry feeds.",
      },
    ],
    stack: ["Python", "FastAPI", "React Native", "TypeScript", "PostgreSQL", "GIS APIs", "OpenCV"],
    gallery: [
      { src: "./media/nav-1.jpeg", caption: "Navigator View — Real-Time Turn-by-Turn Route Guidance" },
      { src: "./media/nav-2.jpeg", caption: "Navigator View — Destination Coordinates & Geolocation Tracking" },
      { src: "./media/nav-3.jpeg", caption: "Navigator View — Dynamic Route Calculation & Arrival Estimation" },
      { src: "./media/nav-admin.jpeg", caption: "Admin Dashboard — Destination Dataset & Coordinate Hub" },
      { src: "./media/nav-guardian.jpeg", caption: "Guardian Portal — Remote Telemetry & Safety Monitoring" },
    ],
  },
  {
    id: "neurocare-ai",
    name: "NeuroCare AI",
    kind: "Healthcare AI / ML",
    headline: "Early Parkinson's vocal biomarker & autism behavioral screening platform",
    status: "ML PIPELINE v1.0.0",
    architectureType: "Supervised ML Screening & Analytics Pipeline",
    coverStat: "94.2%",
    coverLabel: "Predictive confidence on acoustic vocal biomarkers with longitudinal patient tracking",
    github: "https://github.com/zyed-110",
    problemStatement:
      "Early detection of neurodegenerative conditions such as Parkinson's and behavioral disorders such as autism is hindered by subjective clinical evaluations, high diagnostic costs, and late-stage symptom presentation.",
    objective:
      "Build an accessible, interpretable clinical machine learning screening dashboard processing acoustic vocal biomarkers and validated behavioral datasets to compute risk scores and track patient trajectories.",
    architecture:
      "Modular Python data science pipeline utilizing Scikit-Learn for feature preprocessing, PCA/RFE dimensionality reduction, and probabilistic classification, served through an interactive Streamlit clinician dashboard.",
    capabilities: [
      "Parkinson's disease prediction using vocal biomarker features (jitter, shimmer, F0)",
      "Autism spectrum disorder multi-factor behavioral screening",
      "Random Forest & SVM classification with calibrated ROC-AUC thresholds",
      "Comprehensive patient information and longitudinal progress tracking",
      "Visual analytics dashboard built with Streamlit, Pandas, and NumPy",
    ],
    challenges: [
      {
        challenge: "High dimensionality and multicollinearity in vocal impairment features caused overfitting on small cohorts.",
        solution: "Applied PCA and Recursive Feature Elimination (RFE) to isolate the top 10 predictive biomedical features.",
      },
      {
        challenge: "Imbalanced class distribution between healthy controls and positive cases increased false negatives.",
        solution: "Used stratified cross-validation and tuned ROC-AUC decision thresholds to maximize sensitivity.",
      },
    ],
    stack: ["Python", "Scikit-Learn", "Streamlit", "Pandas", "NumPy", "PCA / RFE"],
    gallery: [],
  },
  {
    id: "ev-assistant",
    name: "EV — Personal AI Assistant",
    kind: "Artificial Intelligence",
    headline: "Real-time voice assistant with Supabase memory, multi-model routing, and desktop automation",
    status: "PROTOTYPE v2.5.0",
    architectureType: "Asynchronous Multi-Agent Desktop Architecture",
    image: "./media/ev-1.png",
    github: "https://github.com/zyed-110",
    problemStatement:
      "Traditional voice assistants are locked inside closed cloud ecosystems, lose context across sessions, and cannot execute direct desktop automation, terminal workflows, or browser operations.",
    objective:
      "Architect a full-duplex personal AI desktop assistant with low-latency voice interaction, intelligent multi-model query routing, persistent Supabase memory, and autonomous OS/browser execution.",
    architecture:
      "React and TypeScript frontend paired with an asynchronous Python FastAPI backend over bi-directional WebSockets. Context memories persist in Supabase PostgreSQL while Selenium and PyAutoGUI execute local and browser tasks.",
    capabilities: [
      "Modular client-server system architecture over WebSockets",
      "Real-time conversational voice interaction (Speech Recognition & TTS)",
      "Persistent conversation memory backed by Supabase PostgreSQL",
      "Intelligent multi-model routing based on prompt complexity",
      "Browser and desktop workflow automation via Selenium & PyAutoGUI",
      "Local application execution and terminal command orchestration",
    ],
    challenges: [
      {
        challenge: "Blocking PyAutoGUI desktop actions stalled asynchronous WebSocket communication and voice output.",
        solution: "Isolated automation workers in thread pools with event-driven background queues.",
      },
      {
        challenge: "Preserving long-term memory across extended desktop sessions without hitting token limits.",
        solution: "Created a rolling context summarizer condensing dialogue turns into structured Supabase records.",
      },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Supabase", "WebSockets", "Selenium", "PyAutoGUI"],
    gallery: [
      { src: "./media/ev-1.png", caption: "EV Assistant — Voice Architecture & System Control" },
      { src: "./media/ev-2.png", caption: "EV Assistant — Real-Time Speech Processing & Model Routing" },
      { src: "./media/ev-3.png", caption: "EV Assistant — Browser Automation & Application Control" },
      { src: "./media/ev-4.png", caption: "EV Assistant — Persistent Memory & Supabase Context Backend" },
      { src: "./media/ev-5.png", caption: "EV Assistant — System Automation & Multi-Task Execution" },
    ],
  },
  {
    id: "toya-water",
    name: "TOYA — Water Delivery App",
    kind: "Full-Stack / Mobile Dev",
    headline: "Dual-client customer & driver logistics suite with live tracking and OTP handoff",
    status: "MOBILE SUITE v1.2.0",
    architectureType: "Dual-Client On-Demand Mobile Logistics Suite",
    coverStat: "OTP",
    coverLabel: "Dual-app React Native logistics with atomic dispatch & cryptographic handoff",
    problemStatement:
      "Water tanker delivery logistics in urban and semi-urban communities suffer from manual phone dispatching, zero route visibility, unverified handoffs, and reconciliation disputes.",
    objective:
      "Build an on-demand water logistics mobile ecosystem featuring synchronized customer and driver applications, real-time geolocation tracking, OTP-secured handoffs, and end-to-end payment workflows.",
    architecture:
      "Dual React Native mobile clients communicating with a RESTful Node.js/Python backend and PostgreSQL database, backed by atomic row-level dispatch locking and live geolocation feeds.",
    capabilities: [
      "Separate dedicated Customer and Driver React Native workflows",
      "Instant order placement and atomic driver acceptance queue",
      "Live geolocation delivery tracking with route updates",
      "OTP-based delivery confirmation for secure handoffs",
      "End-to-end payment workflow and automated order state machine",
    ],
    challenges: [
      {
        challenge: "Intermittent cellular connectivity at delivery sites disrupted real-time OTP validation.",
        solution: "Engineered an offline-first cryptographic OTP handshake validated locally by the driver app.",
      },
      {
        challenge: "Race conditions when multiple drivers tapped accept on the same tanker request.",
        solution: "Enforced atomic database transactions with row-level locking in PostgreSQL.",
      },
    ],
    stack: ["React Native", "Node.js", "Python", "PostgreSQL", "REST APIs", "Geolocation"],
    gallery: [],
  },
];

export const SPOTLIGHT_SYSTEMS: SpotlightSystem[] = [
  {
    name: "AI Navigation",
    what: "Accessible walking navigator with GPS, voice guidance, and OpenCV",
    text: "Hands-free pedestrian routing that pairs spoken commands with live obstacle awareness.",
    points: [
      "Kalman-smoothed GPS telemetry and NLP destination resolution over curated GIS datasets.",
      "Asynchronous OpenCV camera frame sampling for real-time obstacle alerts without blocking UI.",
      "Dedicated Navigator, Admin Dataset Hub, and Guardian Remote Telemetry portals.",
    ],
    role: "AI / Mobile Architecture",
    year: "2026 · v1.0.4",
    image: "./media/nav-1.jpeg",
    imageAlt: "AI Navigation System interface",
    projectIndex: 0,
  },
  {
    name: "EV Assistant",
    what: "Full-duplex personal AI with voice, memory, and desktop automation",
    text: "Bridges conversational LLMs with real desktop, browser, and terminal execution.",
    points: [
      "Bi-directional WebSocket audio & text streaming between React/TS and Python FastAPI.",
      "Persistent rolling context memory in Supabase PostgreSQL with multi-model complexity routing.",
      "Non-blocking worker pools driving Selenium browser workflows and PyAutoGUI OS actions.",
    ],
    role: "Systems & AI Engineering",
    year: "2026 · v2.5",
    image: "./media/ev-1.png",
    imageAlt: "EV Personal AI Assistant desktop interface",
    projectIndex: 2,
  },
  {
    name: "NeuroCare AI",
    what: "Clinical ML screening for Parkinson's and Autism",
    text: "Turns acoustic vocal biomarkers and behavioral scores into interpretable risk dashboards.",
    points: [
      "Supervised Random Forest and SVM classifiers tuned on vocal jitter, shimmer, and F0 features.",
      "PCA and Recursive Feature Elimination reducing dimensionality across clinical cohorts.",
      "Streamlit clinician interface with confidence gauges and longitudinal visit tracking.",
    ],
    role: "Healthcare ML Pipeline",
    year: "2025 – 2026",
    image: "./media/ev-2.png",
    imageAlt: "NeuroCare ML analytics pipeline",
    projectIndex: 1,
  },
  {
    name: "TOYA Suite",
    what: "Dual-app water tanker dispatch and OTP handoff platform",
    text: "Synchronizes customer ordering and driver dispatch with live route telemetry.",
    points: [
      "Dedicated React Native apps for customers and tanker drivers over RESTful APIs.",
      "Atomic PostgreSQL dispatch queues eliminating multi-driver acceptance race conditions.",
      "Offline-resilient OTP handoff protocol and automated order state machine.",
    ],
    role: "Full-Stack Mobile Suite",
    year: "2025 – 2026",
    image: "./media/nav-guardian.jpeg",
    imageAlt: "TOYA geolocation and dispatch view",
    projectIndex: 3,
  },
];

export const REPO_KEYCAPS: RepoKeycap[] = [
  {
    key: "NAV",
    label: "NAV",
    name: "AI-Navigation-System",
    kind: "GitHub · Highlight",
    language: "TypeScript",
    color: "#3178c6",
    highlight: true,
    updated: "2026-06-30",
    description:
      "AI-powered accessible walking navigation app combining Kalman-smoothed GPS tracking, voice guidance, GIS datasets, and OpenCV obstacle detection.",
    url: "https://github.com/zyed-110/AI-Navigation-System",
    projectIndex: 0,
  },
  {
    key: "EV",
    label: "EV",
    name: "EV — Personal AI Assistant",
    kind: "System · Highlight",
    language: "Python",
    color: "#3572A5",
    highlight: true,
    updated: "2026",
    description:
      "Real-time personal AI assistant with voice interaction, Supabase persistent context memory, multi-model routing, and Selenium/PyAutoGUI automation.",
    url: "https://github.com/zyed-110",
    projectIndex: 2,
  },
  {
    key: "NC",
    label: "NC",
    name: "NeuroCare AI",
    kind: "Healthcare ML · Highlight",
    language: "Python",
    color: "#3572A5",
    highlight: true,
    updated: "2026",
    description:
      "Early Parkinson's vocal biomarker & Autism behavioral screening platform built with Scikit-Learn, PCA/RFE, Pandas, and Streamlit.",
    url: "https://github.com/zyed-110",
    projectIndex: 1,
  },
  {
    key: "TOYA",
    label: "TOYA",
    name: "TOYA Water Delivery",
    kind: "Mobile Suite · Highlight",
    language: "TypeScript",
    color: "#3178c6",
    highlight: true,
    updated: "2026",
    description:
      "Dual-client customer and driver React Native tanker logistics platform with live geolocation tracking and OTP-verified handoffs.",
    url: "https://github.com/zyed-110",
    projectIndex: 3,
  },
  {
    key: "TRG",
    label: "TRG",
    name: "Trigger-App",
    kind: "GitHub · Highlight",
    language: "Dart",
    color: "#00B4AB",
    highlight: true,
    updated: "2026-03-04",
    description: "Voice-triggered personal safety mobile application built with Flutter / Dart.",
    url: "https://github.com/zyed-110/Trigger-App",
  },
  {
    key: "YOLO",
    label: "YOLO",
    name: "Image-Detection",
    kind: "GitHub · Highlight",
    language: "Python",
    color: "#3572A5",
    highlight: true,
    updated: "2026-03-20",
    description: "Computer vision detection model trained using pre-trained YOLOv8n and OpenCV pipelines.",
    url: "https://github.com/zyed-110/Image-Detection",
  },
  {
    key: "PORT",
    label: "PORT",
    name: "Portfolio-Website",
    kind: "GitHub Repo",
    language: "CSS",
    color: "#563d7c",
    updated: "2026-09-12",
    description: "Personal AI & Software Engineering portfolio showcasing projects, internships, and credentials.",
    url: "https://github.com/zyed-110/Portfolio-Website",
  },
  {
    key: "LIB",
    label: "LIB",
    name: "Library-Management-System",
    kind: "GitHub Repo",
    language: "Python",
    color: "#3572A5",
    updated: "2026-02-19",
    description: "Library Management System developed using Python and relational database workflows.",
    url: "https://github.com/zyed-110/Library-Management-System",
  },
  {
    key: "EXP",
    label: "EXP",
    name: "express-hello-world",
    kind: "GitHub Repo",
    language: "JavaScript",
    color: "#f1e05a",
    updated: "2025-09-22",
    description: "Node.js & Express backend service deployment template.",
    url: "https://github.com/zyed-110/express-hello-world",
  },
  {
    key: "FAST",
    label: "FAST",
    name: "FastAPI-Microservices",
    kind: "Backend Pattern",
    language: "Python",
    color: "#3572A5",
    updated: "2026",
    description: "Modular Python & FastAPI REST/WebSocket patterns with SQL query optimization.",
    url: "https://github.com/zyed-110",
  },
  {
    key: "SUPA",
    label: "SUPA",
    name: "Supabase-Memory-Store",
    kind: "Data Layer",
    language: "SQL",
    color: "#e38c00",
    updated: "2026",
    description: "PostgreSQL schema and rolling session context persistence powering EV Assistant.",
    url: "https://github.com/zyed-110",
  },
  {
    key: "EDA",
    label: "EDA",
    name: "ML-Preprocessing-Suite",
    kind: "Data Science",
    language: "Python",
    color: "#3572A5",
    updated: "2025",
    description: "Automated outlier detection, feature engineering, and Scikit-Learn evaluation pipelines.",
    url: "https://github.com/zyed-110",
  },
];

export const SKILL_GROUPS = [
  {
    name: "Programming Languages",
    items: ["Python", "Java", "SQL", "JavaScript", "TypeScript"],
  },
  {
    name: "AI & Machine Learning",
    items: ["Machine Learning", "Deep Learning", "Computer Vision", "Data Science", "TensorFlow", "OpenCV"],
  },
  {
    name: "Frontend & Mobile",
    items: ["HTML", "CSS", "JavaScript", "React", "React Native", "Streamlit"],
  },
  {
    name: "Backend & Database",
    items: ["FastAPI", "Node.js", "REST APIs", "WebSockets", "MySQL", "PostgreSQL", "Supabase"],
  },
  {
    name: "Data Science & Viz",
    items: ["Pandas", "NumPy", "Scikit-Learn", "Power BI", "Tableau"],
  },
  {
    name: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Selenium", "PyAutoGUI"],
  },
];

export const ACADEMICS_CARDS = [
  {
    role: "Degree · 2022 – 2026",
    stat: "8.1",
    unit: "CGPA / 10",
    title: "B.E. Computer Science & Engineering (Data Science)",
    text: "KNS Institute of Technology, Bengaluru — affiliated to Visvesvaraya Technological University (VTU), Belagavi.",
  },
  {
    role: "Core AI & Systems",
    stat: "07",
    unit: "Core Subjects",
    title: "Foundations & Coursework",
    text: "Artificial Intelligence, Machine Learning, Database Management Systems (DBMS), Data Structures & Algorithms, OOP (Java), Software Engineering, Computer Networks.",
  },
  {
    role: "Applied Builds",
    stat: "15+",
    unit: "Projects",
    title: "From Coursework to Production Systems",
    text: "Translating academic foundations into geospatial navigation, clinical ML screening, desktop AI agents, and cross-platform mobile apps.",
  },
  {
    role: "Verification",
    stat: "06",
    unit: "Credentials",
    title: "Internships & Industry Certifications",
    text: "Verified internships at Contriver & Skillfied Mentor alongside credentials from IBM, Deloitte Australia/Forage, HP LIFE, and EBSCO.",
  },
];

export const SHOWCASE_SLIDES = [
  {
    title: "EV Personal AI",
    result: "Prototype v2.5 · Real-Time Voice & Desktop Automation",
    image: "./media/ev-1.png",
    alt: "EV Personal AI Assistant interface",
  },
  {
    title: "AI Navigation",
    result: "Stable v1.0.4 · GPS + OpenCV Accessible Guidance",
    image: "./media/nav-1.jpeg",
    alt: "AI Navigation route guidance interface",
  },
  {
    title: "Model Routing",
    result: "WebSockets · FastAPI + Supabase Persistent Memory",
    image: "./media/ev-2.png",
    alt: "EV Assistant speech processing and model routing",
  },
  {
    title: "Guardian Telemetry",
    result: "Live Safety · Remote Geofence & Route Monitoring",
    image: "./media/nav-guardian.jpeg",
    alt: "AI Navigation Guardian tracking screen",
  },
  {
    title: "Browser Automation",
    result: "Autonomous · Selenium & PyAutoGUI Execution",
    image: "./media/ev-3.png",
    alt: "EV Assistant browser automation view",
  },
  {
    title: "NeuroCare AI",
    result: "94.2% Predictive Confidence · Parkinson's & Autism Screening",
    number: "94%",
  },
  {
    title: "8.1 CGPA · VTU",
    result: "B.E. CSE (Data Science) · Class of 2026",
    number: "2026",
  },
];

export const SHOWCASE_STATS = [
  { value: "15+", label: "Engineering projects" },
  { value: "2", label: "Industry internships" },
  { value: "6", label: "Verified credentials" },
  { value: "8.1", label: "B.E. CGPA (VTU)" },
  { value: "2026", label: "CSE (Data Science) grad" },
];

export const WALL_TILES = [
  {
    src: "./media/ev-1.png",
    alt: "EV Personal AI Assistant main interface",
    title: "EV — Personal AI Assistant",
    sub: "Voice & Desktop AI",
    span: "is-feature",
  },
  {
    src: "./media/nav-2.jpeg",
    alt: "AI Navigation destination and GPS telemetry",
    title: "AI Navigation System",
    sub: "Kalman GPS & Voice",
    span: "is-wide",
  },
  {
    src: "./media/nav-1.jpeg",
    alt: "AI Navigation turn-by-turn route guidance",
    title: "Navigator Route View",
    sub: "Turn-by-turn Audio",
    span: "is-tall",
  },
  {
    src: "./media/ev-3.png",
    alt: "EV Assistant browser automation interface",
    title: "Selenium & PyAutoGUI",
    sub: "OS Workflow Automation",
    span: "",
  },
  {
    src: "./media/ev-4.png",
    alt: "EV Assistant Supabase context memory",
    title: "Supabase Memory",
    sub: "Persistent Context",
    span: "",
  },
  {
    src: "./media/ev-2.png",
    alt: "EV Assistant multi-model routing",
    title: "Multi-Model Router",
    sub: "FastAPI + WebSockets",
    span: "is-wide",
  },
  {
    src: "./media/nav-admin.jpeg",
    alt: "AI Navigation Admin GIS hub",
    title: "Admin Coordinate Hub",
    sub: "GIS Location Dataset",
    span: "",
  },
  {
    src: "./media/nav-guardian.jpeg",
    alt: "AI Navigation Guardian portal",
    title: "Guardian Telemetry",
    sub: "Live Safety Monitor",
    span: "",
  },
  {
    src: "./media/ev-5.png",
    alt: "EV Assistant multi-task execution",
    title: "Multi-Task Execution",
    sub: "Async Worker Queues",
    span: "is-wide",
  },
  {
    src: "./media/nav-3.jpeg",
    alt: "AI Navigation dynamic arrival estimation",
    title: "Arrival Estimation",
    sub: "Accessible Mobility",
    span: "",
  },
];

export const CERTIFICATIONS: CertificateItem[] = [
  {
    id: "contriver",
    code: "CON-SE-2026",
    status: "Verified",
    isHot: true,
    year: "Jan 2026",
    kind: "Enterprise Internship",
    title: "Software Engineering Internship",
    org: "Contriver · Bengaluru",
    summary:
      "Verified software engineering credential covering modular Python & FastAPI backend services, SQL query optimization, and agile sprint delivery.",
    file: "./certificates/Contriver_Internship.pdf",
    diagramType: "backend",
  },
  {
    id: "skillfied",
    code: "SKI-DS-2025",
    status: "Verified",
    isHot: true,
    year: "Aug 2025",
    kind: "Data Science Internship",
    title: "Data Science Internship",
    org: "Skillfied Mentor Pvt. Ltd.",
    summary:
      "Verified data science internship covering automated cleaning pipelines, exploratory data analysis (EDA), feature engineering, and Scikit-Learn modeling.",
    file: "./certificates/SkillFied_Internship.pdf",
    diagramType: "ml",
  },
  {
    id: "ibm-ds",
    code: "IBM-DS-101",
    status: "Credential",
    year: "2024",
    kind: "IBM Developer Skills Network",
    title: "Data Science 101",
    org: "IBM Developer Skills Network",
    summary:
      "Foundational data science methodology, analytical problem framing, and exploratory workflows certified through IBM.",
    file: "./certificates/Data_Science_101_IBM.pdf",
    diagramType: "ibm",
  },
  {
    id: "deloitte",
    code: "DEL-TC-EXP",
    status: "Simulation",
    year: "2023",
    kind: "Deloitte Australia / Forage",
    title: "Technology Consulting Experience",
    org: "Deloitte Australia · Forage",
    summary:
      "Applied technology consulting simulation spanning enterprise system scoping, architectural recommendations, and stakeholder communication.",
    file: "./certificates/Deloitte_Internship.pdf",
    diagramType: "consulting",
  },
  {
    id: "hp-ai",
    code: "HP-LIFE-AI",
    status: "Credential",
    year: "2023",
    kind: "HP LIFE Foundation",
    title: "Artificial Intelligence for Beginners",
    org: "HP LIFE Foundation",
    summary:
      "Core concepts in artificial intelligence, data-driven decision systems, and responsible deployment fundamentals.",
    file: "./certificates/HP_AI_for_beginners.pdf",
    diagramType: "ai",
  },
  {
    id: "ebsco",
    code: "EBS-RES-DB",
    status: "Credential",
    year: "2023",
    kind: "EBSCO Information Services",
    title: "EBSCO Research Databases Certification",
    org: "EBSCO Information Services",
    summary:
      "Technical literature retrieval, structured query formulation, and academic database research methodology.",
    file: "./certificates/EBSCO.pdf",
    diagramType: "research",
  },
];

export const FEED_LINKS = [
  {
    platform: "GitHub",
    handle: "@zyed-110",
    note: "Public repositories spanning AI Navigation, YOLOv8n detection, and voice safety.",
    href: "https://github.com/zyed-110",
    glow: "#e6edf3",
  },
  {
    platform: "LinkedIn",
    handle: "zyed-a-18786930a",
    note: "Engineering experience, internships, and technical updates.",
    href: "https://www.linkedin.com/in/zyed-a-18786930a/",
    glow: "#0a66c2",
  },
  {
    platform: "Instagram",
    handle: "@zyed_106",
    note: "Behind the builds and life in Bengaluru.",
    href: "https://www.instagram.com/zyed_106/",
    glow: "#e4405f",
  },
  {
    platform: "Naukri",
    handle: "Zyed Aragiddi",
    note: "Verified recruiter profile & full-time availability.",
    href: "https://www.naukri.com/mnjuser/profile?id=&altresid",
    glow: "#0073e6",
  },
];

export const OFFCLOCK_ITEMS = [
  {
    title: "Computer Vision",
    note: "Experimenting with OpenCV, YOLOv8n, and real-time camera inference.",
    icon: "eye",
  },
  {
    title: "Voice & Agents",
    note: "Wiring up multi-model routers, speech recognition, and OS automation.",
    icon: "bot",
  },
  {
    title: "Mobile Systems",
    note: "Designing accessible React Native interfaces with live telemetry.",
    icon: "phone",
  },
  {
    title: "Data Storytelling",
    note: "Turning messy clinical & operational tables into clear Power BI & Streamlit views.",
    icon: "chart",
  },
  {
    title: "Clean Architecture",
    note: "Writing modular Python, FastAPI, and SQL patterns built to scale.",
    icon: "layers",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What kind of roles are you looking for?",
    a: "AI Engineer, Machine Learning Engineer, Data Scientist, or Backend / Full-Stack Software Engineer roles (internships & 2026 graduate full-time). I thrive on building end-to-end systems where ML models meet scalable APIs.",
  },
  {
    q: "What's your core tech stack?",
    a: "Python, Java, SQL, JavaScript, and TypeScript. On the backend I build with FastAPI, Node.js, WebSockets, PostgreSQL, MySQL, and Supabase. For AI/ML I use Scikit-Learn, TensorFlow, OpenCV, Pandas, NumPy, and Streamlit, alongside React and React Native on the client.",
  },
  {
    q: "Where are you based, and are you available now?",
    a: "I'm based in Bengaluru, Karnataka, India (KNS Institute of Technology, VTU, Class of 2026, 8.1 CGPA) and currently interning at Contriver. Open to both in-person Bengaluru roles and remote engineering teams.",
  },
  {
    q: "Which projects best demonstrate your engineering depth?",
    a: "AI Navigation System (React Native + FastAPI + Kalman-filtered GPS + OpenCV obstacle awareness), EV Personal AI Assistant (full-duplex WebSockets + Supabase context memory + Selenium/PyAutoGUI), NeuroCare AI (Parkinson's & autism ML screening), and TOYA (dual-client tanker logistics with OTP handoff).",
  },
  {
    q: "Can I view your résumé and verified certificates?",
    a: "Yes — click the Résumé button in the top bar (or in the About/Skills sections) to open or download my PDF résumé, and inspect or download any of my 6 verified certificates directly from the Credentials section.",
  },
  {
    q: "What's the 3D dotted sphere in the hero?",
    a: "It's an interactive WebGL2 Folding Particle Shell with ~32,500 dynamic points, drifting specks, and a falling particle trail that responds to cursor movement and clicks.",
  },
];
