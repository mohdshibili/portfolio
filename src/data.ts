// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Mohammed Shibily M",
  first: "Mohammed",
  last: "Shibily M",
  location: "Malappuram, Kerala, India",
  email: "mohammedshibilym@outlook.com",
  phone: "+91 8129420018",
  phoneHref: "tel:+918129420018",
  linkedin: "https://www.linkedin.com/in/mohdshibilym/",
  accamate: "https://accamate.in",
  tagline:
    "ACCA Strategic Professional | Accounting and Audit Intern | Building AI tools for audit and bookkeeping",
  role: "Accounting and Audit Intern at Odify Corporate Advisory",
  // Hero ASCII portrait: a text file in /public, drawn character for character
  asciiArt: "/ascii-art.txt",
  // Hero ASCII portrait source: the background-removed photo (made by scripts/make-portrait.mjs)
  portrait: "/portrait.webp",
};

export const stats = [
  { value: "9", label: "ACCA papers passed" },
  { value: "74", label: "Top mark, Advanced Financial Management" },
  { value: "8+", label: "GCC clients on bookkeeping" },
  { value: "3", label: "Big-firm job simulations" },
];

export type Paper = { code: string; name: string; level: string; mark: number };

export const papers: Paper[] = [
  { code: "FA", name: "Financial Accounting", level: "Applied Knowledge", mark: 68 },
  { code: "MA", name: "Management Accounting", level: "Applied Knowledge", mark: 62 },
  { code: "PM", name: "Performance Management", level: "Applied Skills", mark: 50 },
  { code: "TX", name: "Taxation (UK)", level: "Applied Skills", mark: 69 },
  { code: "FR", name: "Financial Reporting", level: "Applied Skills", mark: 70 },
  { code: "AA", name: "Audit and Assurance", level: "Applied Skills", mark: 64 },
  { code: "FM", name: "Financial Management", level: "Applied Skills", mark: 63 },
  { code: "SBR", name: "Strategic Business Reporting (INT)", level: "Strategic Professional", mark: 68 },
  { code: "AFM", name: "Advanced Financial Management", level: "Strategic Professional", mark: 74 },
];

export const experience = [
  {
    when: "Oct 2026 – now",
    role: "Accounting and Audit Intern",
    org: "Odify Corporate Advisory, Kerala",
    points: [
      "Keeps the books for 8+ GCC-based clients in Tally and Excel.",
      "Supports audit work on 8+ GCC client assignments, applying IFRS and ACCA audit procedure.",
      "Works to GCC reporting deadlines inside the firm's review and documentation process.",
    ],
  },
  {
    when: "Peer tutoring",
    role: "Academic mentor, ACCA papers",
    org: "Independent",
    points: [
      "Tutored three peers in AA, SBR, FM and Taxation. All three passed.",
      "Explained hard scenarios with graphs and animations written in code.",
    ],
  },
  {
    when: "1 year",
    role: "Cash and funds manager",
    org: "Local football club",
    points: [
      "Collected subscriptions from about 50 members and ran the club's cash and match funds.",
      "Built a small web app that tracked paid members, dues and totals.",
    ],
  },
  {
    when: "School years",
    role: "Team leader, Bharat Scouts and Guides",
    org: "Rajya Puraskar awardee",
    points: [
      "Led a team of 7 through campsite setup and forest expeditions.",
      "Ran a medical awareness session and coordinated stage operations for about 40 performers at the arts festival.",
    ],
  },
];

export type Project = {
  no: string;
  title: string;
  kind: string;
  summary: string;
  /** Short label and one-line description for the project tiles */
  label: string;
  short: string;
  result?: string;
  tags: string[];
  link?: { href: string; label: string };
  mock: "backlog" | "auditiq" | "agents" | "accamate" | "signsafe" | "support" | "club";
};

export const projects: Project[] = [
  {
    no: "01", label: "Automation", short: "Seven months of driver records turned into the client's Excel books in one day.",
    title: "Seven-month backlog, cleared in a day",
    kind: "Automation · local LLM + Excel",
    summary:
      "A GCC vehicle pickup-and-drop client had seven months of books pending and two days to report. Five drivers sent records as voice notes, typed text and photos of handwritten notebooks. A local language model read all of it and wrote the client's Excel format.",
    result: "700–900 records at about 95% accuracy, then checked by hand. Roughly three weeks of posting done in one day.",
    tags: ["Local LLM", "Speech + OCR", "Excel", "Bookkeeping"],
    mock: "backlog",
  },
  {
    no: "02", label: "Gemini app", short: "Paste a journal entry. Get the IFRS standard, a verdict and the corrected entry.",
    title: "AuditIQ",
    kind: "AI journal entry auditor · Google Gemini",
    summary:
      "Paste a journal entry, get a verdict with no login. AuditIQ names the IFRS standards that apply, the accounts affected, whether the entry is right, and the corrected entry when it is not.",
    tags: ["IFRS", "Double entry", "Gemini", "Prompt design"],
    mock: "auditiq",
  },
  {
    no: "03", label: "AI agents", short: "Agents that prepare the books from a folder of documents, then audit them for errors and fraud.",
    title: "Agentic bookkeeping and audit",
    kind: "React UI on an adapted mini-harness agent framework",
    summary:
      "Drop bank statements, invoices and support into a folder. In bookkeeping mode agents prepare a full set of statements. In audit mode they test the same population for errors, mistakes and signs of fraud. Accounting logic checked by hand.",
    tags: ["Agentic AI", "System prompts", "Fraud tests", "React"],
    mock: "agents",
  },
  {
    no: "04", label: "Study platform", short: "Question bank, exam tracker and forum for ACCA students, in one place.",
    title: "AccaMate",
    kind: "Study platform for ACCA students",
    summary:
      "One place for ACCA candidates instead of separate tools: a question bank and quizzes, a progress and exam tracker, and a community forum, all laid out to the ACCA syllabus.",
    tags: ["Product design", "Full stack", "ACCA syllabus"],
    link: { href: "https://accamate.in", label: "Visit accamate.in" },
    mock: "accamate",
  },
  {
    no: "05", label: "Enterprise", short: "My Udyam-registered software services business, backed by AWS and Azure credits.",
    title: "SignSafe",
    kind: "Udyam-registered software services enterprise",
    summary:
      "A micro enterprise in programming and software services, registered in Kerala in September 2026. It holds AWS and Microsoft Azure startup credits.",
    tags: ["Registration", "Compliance", "Cloud credits"],
    mock: "signsafe",
  },
  {
    no: "06", label: "SaaS product", short: "Support agents that answer in Hinglish and Tanglish from a business's own documents.",
    title: "Multilingual AI support",
    kind: "Multi-tenant SaaS",
    summary:
      "Turns a small business's English catalogue, FAQs and help docs into guardrailed support agents that answer in regional and code-mixed languages like Hinglish and Tanglish, on a web widget and WhatsApp.",
    tags: ["Guardrails", "RAG", "WhatsApp", "SaaS"],
    mock: "support",
  },
  {
    no: "07", label: "Web app", short: "Who has paid, who owes and the total, for a 50-member football club.",
    title: "Club payments tracker",
    kind: "Web app for a 50-member football club",
    summary:
      "Built while running the club's cash for a year: who has paid, who still owes, and the total collected, on one screen.",
    tags: ["Web app", "Cash handling"],
    mock: "club",
  },
];

export const skillGroups = [
  {
    title: "Accounting, audit and finance",
    items: [
      "IFRS and group financial statements",
      "Bookkeeping in Tally and Excel",
      "External audit: risk, controls, substantive testing",
      "Internal audit and risk assessment",
      "Financial analysis and modelling",
      "Investment appraisal and valuation",
      "Management and performance accounting",
      "UK taxation",
    ],
  },
  {
    title: "Data and analytics",
    items: ["Python and Pandas", "SQL", "Power BI", "Advanced Excel and data modelling", "Forensic data analysis"],
  },
  {
    title: "Technology and AI",
    items: [
      "React, HTML, CSS",
      "Gemini and local LLM apps",
      "Agentic workflows and system prompts",
      "Document, image and speech AI",
      "GPU, cloud and high-CPU compute",
      "AWS, Azure, Colab, Kaggle, GitHub",
    ],
  },
];

export const professionalSkills = [
  "Team leadership",
  "Cash handling and collections",
  "Fund management",
  "Client relationships",
  "Teaching with visuals and animation",
  "Tight deadlines",
  "Planning in field conditions",
];

export const openTo = ["Audit", "Financial reporting", "Financial analysis", "Finance operations", "Audit technology"];
export const simulations = [
  { org: "Goldman Sachs", title: "Internal Audit", date: "10 Sep 2026", detail: "Internal audit foundations; risk assessment in Global Banking and Markets." },
  { org: "EY", title: "Audit", date: "13 Aug 2026", detail: "Understanding the business, sustainability reporting, significant accounts, control and substantive testing." },
  { org: "Deloitte Australia", title: "Data Analytics", date: "10 Aug 2026", detail: "Data analysis and forensic technology." },
];

export const certifications = [
  { title: "Pandas: Data Manipulation with Python", org: "Kaggle", date: "13 Aug 2026" },
  { title: "AI Literacy Mission", org: "Qismat Foundation", date: "15 Aug 2026" },
  { title: "AI For All: AI Appreciate", org: "Intel with CBSE, Digital India", date: "20 Oct 2025" },
  { title: "AI For All: AI Aware", org: "Intel with CBSE, Digital India", date: "20 Oct 2025" },
];

export const awards = [
  { title: "Rajya Puraskar", detail: "State-level award, Bharat Scouts and Guides" },
  { title: "2nd place, sub-district coding competition, 2019", detail: "A KSRTC website in pure HTML and CSS, among about 20 entrants" },
];

export const languages = [
  { name: "English", level: "Fluent", pct: 95 },
  { name: "Malayalam", level: "Native", pct: 100 },
  { name: "Hindi", level: "Intermediate", pct: 60 },
  { name: "Arabic", level: "Intermediate", pct: 55 },
];

export const education = {
  degree: "Bachelor of Commerce (General)",
  school: "Indira Gandhi National Open University (IGNOU)",
  detail: "All 24 courses completed as of 2 September 2026, with assignment scores of 80 to 92.",
};

export const acca = {
  registered: "17 November 2020",
  status: "Active student in good standing (ACCA letter, 23 July 2026)",
  equivalence: "Recognised by UK ENIC as comparable to a UK taught master's degree",
};

// ---------- Experience timeline (left to right, oldest first) ----------
// A year chip sits before the events of that year. Undated items show their
// duration in `when` instead of a date.
export type TimelineKind = "work" | "study" | "award" | "lead" | "build";
export type TimelineItem =
  | { type: "year"; label: string }
  | { type: "event"; kind: TimelineKind; when: string; title: string; text: string };

export const timeline: TimelineItem[] = [
  { type: "event", kind: "lead", when: "School years", title: "Scouts team leader", text: "Led a team of 7. Rajya Puraskar awardee." },
  { type: "year", label: "2019" },
  { type: "event", kind: "award", when: "2019", title: "Coding competition, 2nd", text: "A KSRTC site in pure HTML and CSS." },
  { type: "year", label: "2020" },
  { type: "event", kind: "study", when: "Nov 2020", title: "Registered with ACCA", text: "Nine papers passed since, up to SBR and AFM." },
  { type: "event", kind: "lead", when: "Alongside ACCA", title: "Peer tutor", text: "Three peers tutored. All three passed." },
  { type: "event", kind: "work", when: "1 year", title: "Football club treasurer", text: "Cash and dues for about 50 members." },
  { type: "year", label: "2025" },
  { type: "event", kind: "study", when: "Oct 2025", title: "Intel AI For All", text: "AI Aware and AI Appreciate stages." },
  { type: "year", label: "2026" },
  { type: "event", kind: "study", when: "Aug – Sep 2026", title: "Big-firm job simulations", text: "Deloitte, EY and Goldman Sachs on Forage." },
  { type: "event", kind: "study", when: "Sep 2026", title: "B.Com courses complete", text: "All 24 IGNOU courses, scores 80 to 92." },
  { type: "event", kind: "build", when: "Sep 2026", title: "SignSafe registered", text: "My Udyam-registered software business." },
  { type: "event", kind: "work", when: "Oct 2026 – now", title: "Accounting and audit intern", text: "Odify Corporate Advisory. 8+ GCC clients." },
];