/*
 * Where BankFlow can be opened, set on the host (or in .env.local) — see
 * .env.example.
 *
 * NEXT_PUBLIC_BANKFLOW_URL is the running app: the project's title and its
 * "Open live demo" button point there. The source button links to the public
 * repository; NEXT_PUBLIC_BANKFLOW_SOURCE_URL overrides it if the code moves.
 */
export const BANKFLOW_LIVE_URL = process.env.NEXT_PUBLIC_BANKFLOW_URL?.trim() || null;
export const BANKFLOW_SOURCE_URL =
  process.env.NEXT_PUBLIC_BANKFLOW_SOURCE_URL?.trim() || "https://github.com/blendbuzuku/bankflow";

export type SideProject = {
  /** Anchor and key for the project. */
  id: string;
  title: string;
  description: string;
  /** The running app; the title and an "Open live demo" button point there. */
  liveUrl: string | null;
  /** Public source code; leave null for a private repository. */
  sourceUrl: string | null;
  /** Shown in the browser frame around the screenshots when there is no live URL. */
  host: string;
  stack: string[];
  /** One line above the architecture drawing. */
  architectureIntro: string;
  architecture: {
    client: { name: string; detail: string };
    services: { name: string; detail: string }[];
    stores: { name: string; detail: string }[];
  };
  internals: { title: string; body: string; tags?: string[]; tagsLabel?: string }[];
  screenshots: { src: string; label: string; caption: string; alt: string }[];
};

export const bankflow: SideProject = {
  id: "bankflow",
  title: "BankFlow",
  description:
    "A core-banking application I built in my own time: a retail bank that sends and receives payments through Kosovo's national payment system (KIPS), simulated end to end. Customers, tellers, operations staff and administrators each get their own screens.",
  liveUrl: BANKFLOW_LIVE_URL,
  sourceUrl: BANKFLOW_SOURCE_URL,
  host: "bankflow",
  stack: [
    "Java 21",
    "Spring Boot 4",
    "Spring Security",
    "JPA / Hibernate",
    "Flyway",
    "PostgreSQL",
    "MongoDB",
    "Angular",
    "TypeScript",
    "ISO 20022 XML",
  ],

  architectureIntro: "Three Spring Boot services behind one Angular front end, talking over REST.",

  /** How the pieces fit, drawn left to right: the front end, the services, where data lives. */
  architecture: {
    client: { name: "Angular", detail: "One front end, screens by role" },
    services: [
      { name: "auth-service", detail: "Sign-in, issues JWTs" },
      { name: "account-service", detail: "Clients, accounts, balances" },
      { name: "transaction-service", detail: "Payments, ledger, messaging, end of day" },
    ],
    stores: [
      { name: "PostgreSQL", detail: "Accounts and the ledger" },
      { name: "MongoDB", detail: "Archive of every ISO 20022 message" },
    ],
  },

  /** What happens inside, one concern each. */
  internals: [
    {
      title: "ISO 20022 messaging",
      body: "Builds and parses the XML behind every payment, status report, return, recall and statement, and validates each message against KIPS's official XSD schemas — going out and coming in.",
      tags: ["pacs.008", "pacs.002", "pacs.004", "camt.056", "camt.029", "camt.053"],
      tagsLabel: "Message types",
    },
    {
      title: "Double-entry ledger",
      body: "Every movement posts as balanced debit and credit legs with an audit trail. Money in flight waits in suspense accounts until the scheme settles or rejects it, so nothing is ever half-moved.",
    },
    {
      title: "Payment routing",
      body: "Routes each payment as on-us, outbound or inbound across KIPS's ACH and RTGS schemes, applying each scheme's rules and the bank's fee tariffs. A built-in console plays the other banks, so accepts, rejects, returns and recalls can all be run end to end.",
    },
    {
      title: "Consistency",
      body: "Account rows are locked with PESSIMISTIC_WRITE while a payment posts, so two payments at once can't spend the same balance. Money is BigDecimal throughout, and 29 Flyway migrations own the schema, with Hibernate only validating it.",
    },
    {
      title: "Security and controls",
      body: "Stateless JWT authentication with role-based access, and the services call each other with their own service token. Payments above a per-currency limit wait for a second person, and whoever made a payment can never approve it.",
    },
    {
      title: "End of day",
      body: "The day closes on the bank's business calendar, not the server clock. It refuses to close unless the trial balance nets to zero in every currency, and a closed day can't take new postings.",
    },
  ],

  screenshots: [
    {
      src: "/projects/bankflow/customer-dashboard.jpg",
      label: "Customer view",
      caption: "What a customer sees: their accounts, balances and recent activity.",
      alt: "BankFlow customer dashboard with accounts and recent activity",
    },
    {
      src: "/projects/bankflow/four-eyes-approval.jpg",
      label: "Approvals",
      caption: "Large payments wait for a second person to approve them before any money moves.",
      alt: "Approving a 12,000 EUR payment raised by another user",
    },
    {
      src: "/projects/bankflow/iso20022-message.jpg",
      label: "Payment messages",
      caption: "Each payment's ISO 20022 message, shown in readable form next to the raw XML.",
      alt: "A pacs.008 payment message shown in readable form",
    },
    {
      src: "/projects/bankflow/kips-console.jpg",
      label: "Test console",
      caption: "A console that plays the other banks, so every flow can be tested end to end.",
      alt: "The console answering payments on behalf of other banks",
    },
    {
      src: "/projects/bankflow/end-of-day.jpg",
      label: "End of day",
      caption: "Closing the day, only after the ledger is proved to balance and reconcile.",
      alt: "Confirming the close of the business day with its figures",
    },
  ],
};

export const uniTreg: SideProject = {
  id: "unitreg",
  title: "uniTreg",
  description:
    "A classifieds marketplace for Kosovo where people and businesses buy, sell, rent and book almost anything: homes and holiday stays, cars and rent-a-car, goods new or used, services and jobs. Buyers and sellers chat live, make offers, book dates and review each other once a deal is done, in Albanian, English or German, on a computer or as an app on the phone.",
  liveUrl: null,
  sourceUrl: null,
  host: "unitreg",
  stack: [
    "C#",
    "ASP.NET Core 10",
    "EF Core 10",
    "PostgreSQL",
    "PostGIS",
    "SignalR",
    "Angular 22",
    "TypeScript",
    "Leaflet",
    "Stripe",
    "Playwright",
  ],

  architectureIntro:
    "One ASP.NET Core API, grouped by feature, behind one Angular app that also installs on a phone.",

  architecture: {
    client: { name: "Angular", detail: "Web app and installable phone app" },
    services: [
      { name: "REST API", detail: "Ads, search, accounts, payments" },
      { name: "SignalR hub", detail: "Live chat, seen and typing" },
      { name: "Background workers", detail: "Expiry, alerts, email and push" },
    ],
    stores: [
      { name: "PostgreSQL + PostGIS", detail: "Ads, chats, deals, map search" },
      { name: "S3 storage", detail: "Photos, and CVs kept private" },
    ],
  },

  internals: [
    {
      title: "Categories as data",
      body: "Every category, its fields and the deals it allows (sale, monthly rent, per night, per day) are defined once. The posting wizard, search filters, result cards and server-side validation are all generated from that, so a new category is a backend-only change. The fields live in a GIN-indexed jsonb column.",
    },
    {
      title: "Search and maps",
      body: "All 38 municipalities with about 590 neighbourhoods and villages, found as you type with or without ë and ç. Ads carry a PostGIS geography point with a GiST index, so the map does radius and bounding-box search with price pins, and any search can be saved as an email alert.",
    },
    {
      title: "Chat and deals",
      body: "Live chat over SignalR with seen and typing, photos and quick replies. Offers, booking requests and courier orders arrive in the chat as cards to accept or decline; when a deal is marked done, both sides review each other, the way Vinted does it.",
    },
    {
      title: "Accounts and security",
      body: "Short-lived JWTs with refresh tokens in an http-only cookie, rotated on every use with reuse detection that revokes the whole family. A security stamp logs out every device at once, with lockout and rate limits on login, phone reveal and messages. Anyone can hibernate or delete their own account.",
    },
    {
      title: "Payments",
      body: "Ad boosts and monthly business plans, paid by card through Stripe Checkout, confirmed only by its signed webhook, or by bank transfer confirmed in the admin panel. Each payment method is its own provider class, and the ad entity guards its own state changes.",
      tags: ["Result<T>", "Strategy", "Specification", "Decorator", "Adapter"],
      tagsLabel: "Patterns",
    },
    {
      title: "Tested end to end",
      body: "224 integration tests run against a real PostGIS database, and Playwright scripts walk through whole real-life stories in the browser: posting, searching, chatting, booking and paying. Photos are resized into three sizes with their EXIF and GPS data removed.",
    },
  ],

  screenshots: [
    {
      src: "/projects/universal-market/home.jpg",
      label: "Home",
      caption: "One search box for anything, anywhere in Kosovo, with a tile per category.",
      alt: "uniTreg home page with a search box and category tiles",
    },
    {
      src: "/projects/universal-market/search.jpg",
      label: "Search",
      caption: "Filters built from each category's own fields, here make, price and deal type for cars.",
      alt: "Search results for cars with filters for make and type of ad",
    },
    {
      src: "/projects/universal-market/stay-booking.jpg",
      label: "Booking",
      caption: "A stay that takes date requests, with the guests and the total worked out.",
      alt: "An apartment for nightly stays with check-in and check-out dates",
    },
    {
      src: "/projects/universal-market/offer-chat.jpg",
      label: "Offers in chat",
      caption: "An accepted offer in the live chat, ready to be marked as sold so both can review.",
      alt: "A chat where the seller accepted an offer of 153 euros",
    },
    {
      src: "/projects/universal-market/business-page.jpg",
      label: "Business page",
      caption: "Businesses get their own public page with all their ads and reviews.",
      alt: "A real estate agency's page listing its houses, flats and land",
    },
  ],
};

export const duoPrime: SideProject = {
  id: "duo-prime",
  title: "DUO PRIME",
  description:
    "A real estate website I built for DUO PRIME SH.P.K., a property company in Kosovo, now live. Visitors search homes, flats and land on a map, check whether a price is fair and walk through a home in 3D, then contact the owner by WhatsApp, phone or a form, all without an account. The owner runs everything from an admin panel.",
  liveUrl: "https://duoprime-shpk.com",
  sourceUrl: null,
  host: "duoprime-shpk.com",
  stack: [
    "C#",
    "ASP.NET Core 10",
    "EF Core 10",
    "PostgreSQL",
    "Angular 22",
    "TypeScript",
    "three.js",
    "Leaflet",
    "Docker",
    "Caddy",
  ],

  architectureIntro:
    "One ASP.NET Core minimal API and an Angular site, run with Docker on a single server.",

  architecture: {
    client: { name: "Angular", detail: "Public site (SQ / EN) and admin panel" },
    services: [
      { name: "Public API", detail: "Search, listings, enquiries" },
      { name: "Admin API", detail: "Listings, media, floor plans (JWT)" },
    ],
    stores: [
      { name: "PostgreSQL", detail: "Listings and enquiries" },
      { name: "Upload storage", detail: "Photos, videos and plans" },
    ],
  },

  internals: [
    {
      title: "From a floor plan to 3D",
      body: "The owner uploads the architect's plan as an image or PDF. My own detector finds the walls from pairs of parallel lines, doors from the gaps between them, windows, the scale and the rooms, and furnishes each room to suit it. After a quick review, visitors get a three.js dollhouse and a walk-through with a guided tour, measurements and a choice of colours.",
    },
    {
      title: "Fair price check",
      body: "Every listing's price per m² is compared with similar active listings in the same neighbourhood, or the city when there are too few, and shown on a scale from below to above market. No verdict is given on fewer than three comparables.",
    },
    {
      title: "Map search",
      body: "Search sits side by side with a Leaflet map: price pins, search this area, and pins already viewed set apart. Land is measured in ari with a price per ar, and every one of Kosovo's 38 municipalities can be picked.",
    },
    {
      title: "Enquiries without accounts",
      body: "Visitors save homes in their own browser and ask through WhatsApp with a pre-filled message, a call or a form. Enquiries land in the admin inbox and by email, protected by a honeypot field and rate limits.",
    },
    {
      title: "Admin panel",
      body: "Listings in Albanian and English with a location picked on a map, drag-and-drop photos with a chosen cover, video uploads up to 500 MB, and statuses from draft to sold. Lowering a price marks the listing as a price drop by itself.",
    },
    {
      title: "Running it",
      body: "Docker Compose on one Ubuntu server, with Caddy for automatic HTTPS, database migrations applied on start, and scripts for updates and backups.",
    },
  ],

  screenshots: [
    {
      src: "/projects/duo-prime/home.jpg",
      label: "Home",
      caption: "One simple search: buy or rent, where, what type and up to what price.",
      alt: "DUO PRIME home page with a search for homes, flats or land",
    },
    {
      src: "/projects/duo-prime/map-search.jpg",
      label: "Map search",
      caption: "Results next to a map of Kosovo with a price pin for every listing.",
      alt: "Search results beside a dark map with price pins",
    },
    {
      src: "/projects/duo-prime/fair-price.jpg",
      label: "Fair price",
      caption: "How the price per m² compares with similar homes nearby, and the monthly payment.",
      alt: "A fair price scale and a mortgage calculator on a listing",
    },
    {
      src: "/projects/duo-prime/3d-view.jpg",
      label: "3D view",
      caption: "The apartment built in 3D from its floor plan, furnished room by room.",
      alt: "A furnished 3D dollhouse of a two-bedroom apartment",
    },
    {
      src: "/projects/duo-prime/plan-editor.jpg",
      label: "Plan editor",
      caption: "The admin tool that reads the architect's plan and lets the owner correct it.",
      alt: "The admin floor plan editor with walls, doors, windows and rooms traced",
    },
  ],
};

/** The side projects, in the order they are shown. */
export const sideProjects: SideProject[] = [bankflow, uniTreg, duoPrime];

/** Work projects, each with the company it was built at. */
export const projects = [
  {
    title: "RLLB Account Reporting",
    company: "Best Vision Solutions & Services",
    description:
      "Stored procedures that report bank accounts to the Central Bank of Kosovo's national account register, covering the 2026 amendments, mass reporting and RLLB cases, each taken through UAT to production.",
    tech: ["SQL Server", "T-SQL", "Stored procedures", "C#"],
  },
  {
    title: "Credential Helper",
    company: "Best Vision Solutions & Services",
    description:
      "Moved the server credentials of the RLLB applications out of plain-text configuration into Windows Credential Manager, encrypted with DPAPI and read as SecureString through the shared connection library.",
    tech: [".NET", "DPAPI", "Windows Credential Manager"],
  },
  {
    title: "TIPS Payment Monitoring System",
    company: "ASEE by Asseco",
    description:
      "Real-time payment monitoring platform for TIPS transactions, processing and forwarding payments within the mandatory 10-second window.",
    tech: [".NET 8", "SQL Server", "ISO 20022"],
  },
  {
    title: "Email Dispatcher API",
    company: "ASEE by Asseco",
    description:
      "High-throughput email orchestration system processing over 500 emails per minute with 99.98% reliability.",
    tech: [".NET 8", "MailKit", "SQL Server", "TPL Dataflow"],
  },
  {
    title: "File Intake API",
    company: "ASEE by Asseco",
    description:
      "Secure REST API allowing merchants to submit banking files with JWT authentication and audit logging.",
    tech: ["ASP.NET Core", "EF Core", "SQL Server", "JWT"],
  },
  {
    title: "Swift Watcher",
    company: "ASEE by Asseco",
    description:
      "Windows Service that monitors SWIFT acknowledgements, generates reports, and dispatches emails automatically.",
    tech: ["Windows Service", "WPF", "SQL Server"],
  },
  {
    title: "Swift Client Register",
    company: "ASEE by Asseco",
    description:
      "Banking client management desktop application with RBAC, fee management, reporting, and audit logging.",
    tech: [".NET Framework", "Windows Forms", "SQL Server"],
  },
  {
    title: "Business Intelligence Platform",
    company: "KuBIT Solutions",
    description:
      "Full-stack analytics solution delivering business insights through dashboards and reporting.",
    tech: ["React", "ASP.NET Core", "SQL Server"],
  },
];
