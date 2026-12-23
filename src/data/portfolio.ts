export const profile = {
  name: "Krunal Maurya",
  role: "Backend Developer",
  stackLine: "Node.js · Express.js · PHP · Laravel · CodeIgniter",
  location: "Ahmedabad, Gujarat, India",
  email: "krunalmaurya7698@gmail.com",
  phone: "+91 8849652931",
  phoneHref: "tel:+918849652931",
  linkedin: "https://www.linkedin.com/in/krunal-maurya-781a15224",
  availability: "Immediate Joiner",
  experience: "4 yrs 10 mos",
  headline:
    "I build the APIs and real-time systems behind ride booking, food delivery, hotel and auction platforms — secure, scalable, and production-proven.",
  summary:
    "Backend Developer with ~4 years 10 months of experience building and maintaining REST APIs and real-time features in Node.js / Express.js, including ~2 years with PHP, Laravel and CodeIgniter at Hyperlink Infosystem. Hands-on with PostgreSQL, MySQL, MongoDB, Sequelize, Redis, Socket.IO, JWT + RBAC, payment gateways and Firebase push notifications across 8+ client projects.",
};

export const stats = [
  { value: "4y 10m", label: "Backend experience" },
  { value: "8+", label: "Client projects shipped" },
  { value: "2", label: "Stacks: Node.js + PHP/Laravel" },
  { value: "4", label: "Production domains" },
];

export type Project = {
  id: string;
  codename: string;
  image: string;
  title: string;
  headline: string;
  domain: string;
  summary: string;
  role: string;
  highlights: string[];
  tradeoff: string;
  stack: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "ride-booking",
    codename: "SwiftRide",
    image: "/projects/swiftride-photo.jpg",
    title: "Ride Booking & Live Tracking",
    headline: "Live ride tracking that stays accurate when hundreds of drivers move at once.",
    domain: "Mobility · Real-time",
    summary:
      "APIs for ride booking, driver assignment, pricing, trip management and ride history — with live tracking, payments and notifications for riders and drivers.",
    role: "Backend Developer — APIs, real-time tracking, payments",
    highlights: [
      "Driver assignment & pricing logic with trip lifecycle (request → accept → trip → history)",
      "Live location streaming via Socket.IO + Redis pub/sub for rider-facing tracking",
      "Payment processing and Firebase push notifications at each trip stage",
    ],
    tradeoff:
      "Polling location every few seconds is simple but wasteful and laggy. I moved to Socket.IO rooms per ride with Redis-backed scaling so tracking updates push instantly and stay scoped to the participants of each ride.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "Socket.IO", "Redis", "React.js"],
    accent: "from-emerald-400 to-teal-500",
  },
  {
    id: "food-delivery",
    codename: "CraveDash",
    image: "/projects/cravedash-photo.jpg",
    title: "Food Delivery Platform",
    headline: "Order workflows from restaurant menu to doorstep — without status confusion.",
    domain: "Food delivery · Multi-role",
    summary:
      "APIs for users, restaurants, menus, orders and delivery-status workflows, supporting both the admin panel and mobile apps from one backend.",
    role: "Backend Developer — order & delivery APIs",
    highlights: [
      "Menu, cart and order APIs with clear delivery-status transitions",
      "Multi-role access (customer, restaurant, delivery, admin) via JWT + RBAC",
      "Admin-panel and mobile integrations sharing one consistent API surface",
    ],
    tradeoff:
      "The hard part is state consistency: an order's status must mean the same thing in the app, the admin panel and notifications. I centralised status transitions in the backend so no client invents its own lifecycle.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "React.js", "JWT", "RBAC"],
    accent: "from-orange-400 to-rose-500",
  },
  {
    id: "hotel-management",
    codename: "StayGrid",
    image: "/projects/staygrid-photo.jpg",
    title: "Hotel Management System",
    headline: "Booking and availability that hotel staff can trust at the front desk.",
    domain: "Hospitality · Admin dashboards",
    summary:
      "Booking, room-availability and admin-dashboard features with role-based APIs, plus query optimisation for reporting.",
    role: "Backend Developer — booking & reporting APIs",
    highlights: [
      "Room-availability checks that prevent double-booking conflicts",
      "Role-based admin APIs for staff workflows and dashboards",
      "Query optimisation so reporting stays fast as bookings grow",
    ],
    tradeoff:
      "Availability looks like a simple date check until two guests race for the same room. Enforcing the rule in the database layer — not just the UI — is what makes it trustworthy under real load.",
    stack: ["Node.js", "Express.js", "REST APIs", "SQL", "PostgreSQL"],
    accent: "from-sky-400 to-indigo-500",
  },
  {
    id: "auction",
    codename: "BidPulse",
    image: "/projects/bidpulse-photo.jpg",
    title: "Auction Management System",
    headline: "Real-time bidding where the last second matters most.",
    domain: "Auctions · Real-time bidding",
    summary:
      "Real-time bidding with automated winner calculation — every bid broadcast instantly, every auction closed fairly.",
    role: "Backend Developer — real-time bidding engine",
    highlights: [
      "Socket.IO bidding with instant broadcast to all participants",
      "Automated winner calculation when the timer closes",
      "Redis-backed state for fast, consistent bid handling",
    ],
    tradeoff:
      "Auctions fail on race conditions: two 'winning' bids at the same millisecond. Serialising bid acceptance server-side and broadcasting the accepted state — not each client's guess — keeps the auction fair.",
    stack: ["Node.js", "Socket.IO", "SQL", "Redis"],
    accent: "from-violet-400 to-fuchsia-500",
  },
];

export const additionalExposure = [
  "Medical Management",
  "Parking Management",
  "Pet Walker",
  "Social Media applications",
];

export const skillGroups = [
  {
    title: "Backend",
    icon: "server",
    items: ["Node.js", "Express.js", "PHP", "Laravel", "CodeIgniter", "REST APIs", "JWT Auth", "RBAC"],
  },
  {
    title: "Databases & ORM",
    icon: "database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Sequelize ORM", "Schema Design", "Query Optimisation"],
  },
  {
    title: "Real-time & Integrations",
    icon: "radio",
    items: ["Socket.IO", "Mastercard Gateway", "Benefit Gateway", "Firebase Push", "Third-party APIs"],
  },
  {
    title: "Languages & Frontend",
    icon: "code",
    items: ["JavaScript", "Python", "React.js", "Next.js", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Tools",
    icon: "wrench",
    items: ["Git", "GitHub", "Postman", "VS Code", "Cursor"],
  },
];

export const aiTools = [
  {
    name: "Claude Code",
    vendor: "Anthropic",
    category: "Agentic coding",
    description:
      "Terminal-based AI agent for multi-file edits, refactoring legacy PHP/Node codebases, and debugging production issues across large repositories.",
    useFor: ["Refactoring", "Codebase search", "Bug fixing"],
    accent: "from-orange-400 to-amber-500",
    initials: "CC",
  },
  {
    name: "Antigravity",
    vendor: "Google",
    category: "Agentic development platform",
    description:
      "Google's agent-first IDE for orchestrating parallel AI agents — planning, coding and verifying full-stack features end to end.",
    useFor: ["Agent workflows", "Full-stack features", "Verification"],
    accent: "from-sky-400 to-blue-600",
    initials: "AG",
  },
  {
    name: "Cursor",
    vendor: "Anysphere",
    category: "AI code editor",
    description:
      "AI-native editor used daily for Express/Laravel development — codebase-aware chat, tab completions and Composer multi-file edits.",
    useFor: ["Daily development", "API scaffolding", "Reviews"],
    accent: "from-slate-200 to-slate-400",
    initials: "Cu",
  },
  {
    name: "GitHub Copilot",
    vendor: "GitHub",
    category: "In-editor assistant",
    description:
      "Inline completions and chat inside VS Code/Cursor for boilerplate APIs, Sequelize models, migrations and test cases.",
    useFor: ["Completions", "Unit tests", "Boilerplate"],
    accent: "from-violet-400 to-purple-600",
    initials: "GH",
  },
  {
    name: "ChatGPT",
    vendor: "OpenAI",
    category: "AI assistant",
    description:
      "Problem-solving partner for architecture tradeoffs, SQL query optimisation, payment-gateway integration patterns and documentation.",
    useFor: ["Architecture", "Query optimisation", "Docs"],
    accent: "from-emerald-400 to-teal-600",
    initials: "AI",
  },
  {
    name: "Google AI Studio",
    vendor: "Google",
    category: "Gemini playground & API",
    description:
      "Experimenting with Gemini models and APIs — prototyping AI features, prompt testing and evaluating model output for product ideas.",
    useFor: ["Gemini APIs", "Prototyping", "Prompt testing"],
    accent: "from-blue-400 to-cyan-400",
    initials: "GS",
  },
];

export const experience = [
  {
    role: "Backend Developer (Software Engineer)",
    company: "Hyperlink Infosystem Ltd",
    period: "Jan 2022 — Present",
    location: "Ahmedabad, India",
    points: [
      "~2 years with PHP, Laravel & CodeIgniter; REST APIs in Node.js / Express.js across 8+ client projects",
      "JWT authentication & role-based access for admin, user, driver and vendor workflows",
      "PostgreSQL schemas with Sequelize ORM + query optimisation for performance",
      "Real-time features — live ride tracking, auction bidding, order-status updates — via Socket.IO & Redis",
      "Mastercard & Benefit payment gateway integrations; Firebase push notifications",
      "Production issue investigation across DB, Redis, APIs & integrations with frontend/QA teams",
    ],
  },
];

export const education = [
  { title: "MCA — Master of Computer Applications", org: "Manipal University Jaipur", meta: "Aug 2026" },
  { title: "BCA — Bachelor of Computer Applications", org: "2014 — 2017", meta: "" },
];

export const languages = ["English", "Hindi", "Gujarati"];
