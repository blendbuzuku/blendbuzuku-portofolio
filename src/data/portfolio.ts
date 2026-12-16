export const portfolio = {
  name: "Blend Buzuku",
  role: "Software Engineer | Backend & Full-Stack Development",
  location: "Kosovo",
  email: "blend.buzuku@outlook.com",
  phone: { display: "+383 48 113 344", href: "tel:+38348113344" },
  github: "https://github.com/blendbuzuku",
  linkedin: "https://www.linkedin.com/in/blend-buzuku",

  /** Put a PDF at public/Blend_Buzuku_CV.pdf and the download button appears. */
  cvPath: "/Blend_Buzuku_CV.pdf",

  tagline: "I build reliable software across the backend, frontend and database.",

  summary:
    "In 4+ years I've worked on ERP, business intelligence, point-of-sale and banking systems. I adapt quickly to new domains and tools, and I'm comfortable owning a feature from the database all the way to the screen.",

  /** The first things someone checking a candidate looks for. */
  facts: [
    { label: "Experience", value: "4+ years" },
    { label: "Works across", value: "Backend · Frontend · Data" },
    { label: "Domains", value: "ERP · BI · POS · Banking" },
    { label: "Main stack", value: ".NET · Java · React · Angular" },
    { label: "Location", value: "Kosovo" },
  ],

  skills: [
    {
      group: "Backend",
      items: [".NET 8", "C#", "ASP.NET Core", "Java 21", "Spring Boot", "REST APIs"],
    },
    {
      group: "Frontend",
      items: ["React", "Angular", "TypeScript", "WPF", "Windows Forms"],
    },
    {
      group: "Data",
      items: ["SQL Server", "PostgreSQL", "PostGIS", "MongoDB", "Stored procedures", "Entity Framework"],
    },
    {
      group: "Deployment",
      items: ["Docker", "Docker Compose", "Caddy (HTTPS)", "Linux servers", "IIS", "Vercel", "GitHub Actions"],
    },
    {
      group: "Security",
      items: ["JWT authentication", "Role-based access", "Audit logging", "DPAPI & Credential Manager"],
    },
    {
      group: "Domains",
      items: ["ERP", "Business intelligence", "Point of sale", "Payments & banking", "Regulatory reporting", "ISO 20022 · SWIFT · SEPA"],
    },
  ],

  /** New to me and learned hands-on, so it sits apart from the skills above. */
  learning: {
    topic: "Cloud and Kubernetes",
    intro:
      "I already ship with containers: DUO PRIME runs in production on Docker Compose with Caddy, and this portfolio deploys from GitHub on every push. Next I'm taking that further, into managed cloud hosting and Kubernetes.",
    items: [
      { name: "BankFlow in containers", detail: "Packaging its three services and both databases so the whole bank starts with one command." },
      { name: "Cloud hosting", detail: "Running the apps and a managed database in the cloud, with secrets kept out of the code." },
      { name: "Kubernetes", detail: "The basics: pods, deployments, services and scaling." },
    ],
  },

  experience: [
    {
      role: "Software Developer",
      company: "Best Vision Solutions & Services L.L.C.",
      period: "May 2026 — Present",
      current: true,
      points: [
        "Develop and maintain applications and databases across the BEST core banking platform, e-banking and supporting services for client banks.",
        "Own the database side of the integration with RLLB, the Central Bank of Kosovo's national bank account register: analysed every point of the 2026 amendments and built the stored procedure that reports accounts in the new format, taken through UAT to production.",
        "Built a separate stored procedure for mass reporting of accounts to RLLB, and the stored procedures for RLLB Cases, testing every change for its impact on existing functionality.",
        "Reworked the Credential Helper used by the RLLB applications so server credentials are never in plain text: stored in Windows Credential Manager, encrypted with DPAPI and read as SecureString.",
        "Analysed the KIPS upgrade of Kosovo's national payment system (ACH and RTGS ISO 20022 formats, TIPS interface, participant connectivity and alerts) and its impact on the core banking platform.",
        "Test end-to-end workflows with banks before go-live, give technical support to client banks and analyse failures reported from production.",
      ],
    },
    {
      role: "Software Developer · Product Specialist",
      company: "ASEE by Asseco",
      period: "Nov 2024 — May 2026",
      current: false,
      points: [
        "Developed a real-time TIPS payment monitoring system for Kosovo's instant payments, forwarding transactions within the mandatory 10-second window and generating ISO 20022 pacs.002, pacs.004 and pacs.009 messages.",
        "Developed and extended national payment systems, e-banking, mobile banking, card management and retail banking products delivered to 5 banks in Kosovo.",
        "Optimized SQL queries and database procedures to reduce transaction times and improve throughput.",
        "Deployed integrated solutions across IIS-hosted APIs, Windows services and desktop applications for automated financial operations.",
        "Implemented audit logging for regulatory compliance and provided production support and root cause analysis.",
        "Worked directly with banks as product specialist, turning their requirements into specifications the team could build.",
      ],
    },
    {
      role: "Software Developer",
      company: "KuBIT Solutions",
      period: "Oct 2022 — Nov 2024",
      current: false,
      points: [
        "Developed and maintained an ERP and POS suite used by 50+ business clients, from administration and inventory to point of sale.",
        "Wrote SQL Server jobs and stored procedures that controlled pricing, stock levels and inventory movements.",
        "Reduced latency by 25% in legacy ERP and POS systems by profiling and rewriting the queries on the hottest paths.",
        "Built a business intelligence platform in React on ASP.NET Core that replaced a manual, day-late reporting cycle.",
      ],
    },
  ],
};
