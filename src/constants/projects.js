// Portfolio projects (Works section)
// Order = strength. Production/client work first, experiments last.
export const projects = [
  {
    id: 1,
    name: "MAC-Egypt — UNIDO/NOU/EED M&E Platform",
    description:
      "Full-stack government M&E platform digitizing Egypt's mobile air-conditioning servicing sector: workshop registry, a 13-section field survey with GPS and photo evidence, machine-scored selection, and bilingual reporting. Arabic-first RTL Next.js client over a rich-domain ASP.NET Core 8 API, with 444 backend + 409 frontend tests gating CI/CD.",
    href: "https://rac-egypt.mzahran.tech",
    image: "",
    frameworks: [
      { id: 1, name: "Next.js 16" },
      { id: 2, name: "ASP.NET Core 8" },
      { id: 3, name: "EF Core" },
      { id: 4, name: "SQL Server" },
      { id: 5, name: "853 tests" },
      { id: 6, name: "Arabic RTL" },
    ],
  },
  {
    id: 2,
    name: "Pyramidz API — Residential Owners Portal",
    description:
      "Backend REST API for a residential compound's owners app: phone + OTP registration, National-ID verification via Odoo, unit finances, guest QR passes, and gate access provisioning through a job queue. Took over the client's live database with 1,051 existing users using additive-only migrations, and shipped 48 Jest suites.",
    href: "https://github.com/Zahrannnn/pyramidz-api",
    image: "",
    frameworks: [
      { id: 1, name: "Node.js" },
      { id: 2, name: "Express" },
      { id: 3, name: "MySQL" },
      { id: 4, name: "Sequelize" },
      { id: 5, name: "1,051 users" },
      { id: 6, name: "48 Jest suites" },
    ],
  },
  {
    id: 3,
    name: "RicohFacturation — Supplier Invoice Controls",
    description:
      "French-first invoice control platform shipped at RICOH Europe: a 29-definition control catalog with an async job engine, monthly import gating, and multi-provider support in three audited phases. Blazor Web App on .NET 9 with LinqToDB over PostgreSQL, fully localized FR/EN.",
    href: "https://github.com/Zahrannnn",
    image: "",
    frameworks: [
      { id: 1, name: "Blazor" },
      { id: 2, name: ".NET 9" },
      { id: 3, name: "LinqToDB" },
      { id: 4, name: "PostgreSQL" },
      { id: 5, name: "29 controls" },
    ],
  },
  {
    id: 4,
    name: "Tailgating Detection System",
    description:
      "Live surveillance dashboard shipped at RICOH Europe: MJPEG channel streaming, license-plate OCR workflows, anomaly and history views, role-based access, and audit trails, wired across three OpenAPI-documented REST APIs.",
    href: "https://github.com/Zahrannnn/tailgating-frontend",
    image: "/assets/projects/tailgating.webp",
    frameworks: [
      { id: 1, name: "React 18" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "Redux Toolkit" },
      { id: 4, name: "TanStack Query" },
      { id: 5, name: "MJPEG" },
    ],
  },
  {
    id: 5,
    name: "RICOH Europe — 3D Building Viewer",
    description:
      "Multi-mode 3D space viewer for building capture datasets: Dollhouse, Panorama and Split layouts, room-aware navigation with door-constrained markers, and delta construction comparison across capture dates.",
    href: "https://github.com/Zahrannnn",
    image: "/assets/projects/3d-modelling.webp",
    frameworks: [
      { id: 1, name: "React 19" },
      { id: 2, name: "Three.js" },
      { id: 3, name: "React Three Fiber" },
      { id: 4, name: "GSAP" },
      { id: 5, name: "TypeScript" },
    ],
  },
  {
    id: 6,
    name: "OZ Uniform Store",
    description:
      "Arabic-first RTL e-commerce for a school-uniform retailer moving from paper to online: school/grade catalog, cart and checkout, a .NET backend with Hangfire background jobs, and Bosta shipping integration with verified webhooks.",
    href: "https://github.com/Zahrannnn/oz-backend",
    image: "",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "ASP.NET Core" },
      { id: 3, name: "EF Core" },
      { id: 4, name: "Bosta API" },
      { id: 5, name: "RTL" },
    ],
  },
  {
    id: 7,
    name: "Medical System — Gov Healthcare Insurance Portal",
    description:
      "Live government healthcare insurance portal with citizen, doctor, and admin portals. Built the doctor clinical workspace, applications tracking, and the admin review queue with a 2-developer team (8 merged pull requests).",
    href: "https://medical-system-gov.vercel.app",
    image: "",
    frameworks: [
      { id: 1, name: "React" },
      { id: 2, name: "TypeScript" },
      { id: 3, name: "TanStack Query" },
      { id: 4, name: "next-intl" },
    ],
  },
  {
    id: 8,
    name: "Meapal LogBook — RICOH Activity Platform",
    description:
      "Daily activity log for RICOH teams: calendar-driven pay-period tracking against a 160-hour target with pace markers, three role surfaces, and optimistic UX with undo windows, crash recovery, and draft resumption.",
    href: "https://github.com/Zahrannnn/meapal-logbook",
    image: "",
    frameworks: [
      { id: 1, name: "React 19" },
      { id: 2, name: "TanStack Query" },
      { id: 3, name: "Zod 4" },
      { id: 4, name: "TypeScript" },
    ],
  },
  {
    id: 9,
    name: "NedSwiss CRM Dashboard",
    description:
      "Multilingual admin/staff CRM dashboard with rich data tables, chart analytics, rich-text editing, and cache invalidation tuned per view, across Arabic and English locales.",
    href: "https://stage-nedswiss.vercel.app/",
    image: "/assets/projects/nedx.webp",
    frameworks: [
      { id: 1, name: "Next.js 15" },
      { id: 2, name: "TanStack Table" },
      { id: 3, name: "Recharts" },
      { id: 4, name: "next-intl" },
    ],
  },
  {
    id: 10,
    name: "NedSwiss Marketing Website",
    description:
      "Trilingual marketing website with GSAP/Lenis scroll animations, localized routing, and Zod-validated lead capture.",
    href: "https://ned-swiss.ch/",
    image: "/assets/projects/nedswiss.webp",
    frameworks: [
      { id: 1, name: "Next.js 15" },
      { id: 2, name: "GSAP" },
      { id: 3, name: "Lenis" },
      { id: 4, name: "next-intl" },
    ],
  },
  {
    id: 11,
    name: "AGL Invoice Management — SharePoint → AS400 Pipeline",
    description:
      "Invoice-processing pipeline shipped at RICOH Europe: scanned invoices pulled from SharePoint, a side-by-side document-vs-data verification UI, and validated auto-submission to the enterprise AS400 API.",
    href: "https://github.com/Zahrannnn",
    image: "/assets/projects/agl-invoice.webp",
    frameworks: [
      { id: 1, name: "React 19" },
      { id: 2, name: "Redux Toolkit" },
      { id: 3, name: "TanStack Query" },
      { id: 4, name: "SharePoint" },
    ],
  },
  {
    id: 12,
    name: "Qalam Vision – NLP Keyword Extraction",
    description:
      "Frontend interface for Arabic/multilingual keyword extraction and annotation, integrating Label Studio with file upload, processing-status polling, and exportable annotated datasets.",
    href: "https://github.com/Zahrannnn",
    image: "/assets/projects/qalam.webp",
    frameworks: [
      { id: 1, name: "React 19" },
      { id: 2, name: "Label Studio" },
      { id: 3, name: "TanStack Query" },
      { id: 4, name: "TypeScript" },
    ],
  },
  {
    id: 13,
    name: "CyrusLearn – Interactive Learning Platform",
    description:
      "WE Innovative Hackathon e-learning platform with 3D interactive labs, structured learning paths, quiz engine, collaborative rooms, and an admin dashboard.",
    href: "https://stagging-cylearn.vercel.app/",
    image: "/assets/projects/cyrus.webp",
    frameworks: [
      { id: 1, name: "React 19" },
      { id: 2, name: "React Three Fiber" },
      { id: 3, name: "Redux Toolkit" },
      { id: 4, name: "Shadcn UI" },
    ],
  },
  {
    id: 14,
    name: "ARME Egypt — B2B Medical Equipment Portal",
    description:
      "Bilingual English/Arabic B2B portal for a surgical-instruments supplier: catalogs, lead review, analytics, and a secure admin dashboard.",
    href: "https://www.armegypt.com/",
    image: "",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "next-intl" },
      { id: 3, name: "RTL" },
      { id: 4, name: "Client work" },
    ],
  },
  {
    id: 15,
    name: "AI-Powered Translation Platform",
    description:
      "Multilingual translation product (Arabic, English, French) with Paymob billing from checkout to reconciliation, credit quotas, and an admin dashboard.",
    href: "https://github.com/Zahrannnn",
    image: "/assets/projects/translaxable.webp",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Paymob" },
      { id: 3, name: "next-intl" },
    ],
  },
  {
    id: 16,
    name: "agentic-shop — Agentic AI Shopping System",
    description:
      "Multi-agent shopping pipeline (LangGraph) that turns a one-sentence goal into ranked products, with a deterministic Pydantic v2 scorer and 504 passing tests in offline mock mode.",
    href: "https://github.com/Zahrannnn/agentic-shop",
    image: "",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "LangGraph" },
      { id: 3, name: "FastAPI" },
      { id: 4, name: "504 tests" },
    ],
  },
  {
    id: 17,
    name: "Nabdh — Home Nursing Marketplace Backend",
    description:
      "Modular-monolith NestJS backend for a home-nursing marketplace: booking, auth, geospatial matching with MongoDB 2dsphere, live WebSocket chat, and S3-compatible media storage.",
    href: "https://github.com/Zahrannnn/nabdh-backend",
    image: "",
    frameworks: [
      { id: 1, name: "NestJS" },
      { id: 2, name: "MongoDB" },
      { id: 3, name: "WebSockets" },
      { id: 4, name: "MinIO" },
    ],
  },
  {
    id: 18,
    name: "Attendance API — GPS-Verified Workforce Service",
    description:
      "NestJS service for GPS-verified employee attendance: per-workplace geofencing, timezone-aware working days, and a calendar attendance history.",
    href: "https://github.com/Zahrannnn/attendance",
    image: "",
    frameworks: [
      { id: 1, name: "NestJS" },
      { id: 2, name: "MongoDB" },
      { id: 3, name: "Swagger" },
    ],
  },
  {
    id: 19,
    name: "Wasla CRM – Full Platform",
    description:
      "Multi-tenant CRM graduation project: Next.js client over a clean 3-layer .NET 8 backend with SignalR notifications, Hangfire jobs, and Paymob payments, plus AI feedback moderation (DistilBERT + DeHateBERT).",
    href: "https://wasla-crm.vercel.app/en/login",
    image: "/assets/projects/wasla.webp",
    frameworks: [
      { id: 1, name: "Next.js 15" },
      { id: 2, name: "ASP.NET Core 8" },
      { id: 3, name: "SignalR" },
      { id: 4, name: "Paymob" },
    ],
  },
  {
    id: 20,
    name: "Gym Management API",
    description:
      "Gym subscription API with cryptographic QR check-in: atomic session deduction under concurrency via SQL applocks, time-based and per-sale credit subscriptions, and RFC 7807 errors.",
    href: "https://github.com/Zahrannnn/Gym-Management",
    image: "",
    frameworks: [
      { id: 1, name: "ASP.NET Core 8" },
      { id: 2, name: "EF Core" },
      { id: 3, name: "xUnit" },
    ],
  },
  {
    id: 21,
    name: "AI Job Searcher",
    description:
      "Agent pipeline that scrapes job boards, scores fit, and generates tailored LaTeX resumes and cover letters, with a dashboard for one-click PDF export.",
    href: "https://github.com/Zahrannnn/ai-job-searcher",
    image: "",
    frameworks: [
      { id: 1, name: "Python" },
      { id: 2, name: "Claude Code" },
      { id: 3, name: "LaTeX" },
    ],
  },
  {
    id: 22,
    name: "Standby Egypt",
    description: "Client website for Standby Egypt.",
    href: "https://standby-eg.com/",
    image: "",
    frameworks: [
      { id: 1, name: "Frontend" },
      { id: 2, name: "Client work" },
    ],
  },
  {
    id: 23,
    name: "Best Valet",
    description: "Client valet service web experience.",
    href: "https://best-valet.vercel.app/",
    image: "",
    frameworks: [
      { id: 1, name: "Next.js" },
      { id: 2, name: "Client work" },
    ],
  },
  {
    id: 24,
    name: "Planit Software",
    description: "Client product site for Planit Software.",
    href: "https://planit-software.vercel.app/",
    image: "",
    frameworks: [
      { id: 1, name: "Frontend" },
      { id: 2, name: "Client work" },
    ],
  },
  {
    id: 25,
    name: "Notecker",
    description: "Client web app for Notecker.",
    href: "https://notecker.vercel.app/",
    image: "",
    frameworks: [
      { id: 1, name: "Frontend" },
      { id: 2, name: "Client work" },
    ],
  },
];
