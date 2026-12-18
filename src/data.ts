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
  accamate: "https://accamate.pages.dev/",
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
  mock: "backlog" | "auditiq" | "ledgr" | "agents" | "accamate" | "signsafe" | "support" | "club";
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
    no: "02", label: "Live app", short: "A senior audit desk: in-depth IFRS briefings and journal reviews with audit procedures.",
    title: "Auditor AI",
    kind: "IFRS briefings and journal review · Google Gemini",
    summary:
      "Pick any IFRS standard for a full technical briefing: scope, recognition, measurement, disclosure, judgements and audit points. Or paste journal entries and a scenario and get a review the way a senior audit manager would do it.",
    tags: ["IFRS", "Journal review", "Gemini"],
    link: { href: "https://auditorai.pages.dev/", label: "Open Auditor AI" },
    mock: "auditiq",
  },
  {
    no: "03", label: "Live app", short: "IFRS bookkeeping in the browser: double-entry journal, financial statements and AI insights.",
    title: "Ledgr",
    kind: "AI-assisted IFRS bookkeeping · Google Gemini",
    summary:
      "Set up a company with an IFRS-aligned chart of accounts, or start from a sample company with a year of posted journals. Ledgr keeps the double-entry journal, produces IFRS financial statements and adds Gemini-powered insights, all in the browser.",
    tags: ["IFRS", "Double entry", "Statements"],
    link: { href: "https://ledgrai.pages.dev/", label: "Open Ledgr" },
    mock: "ledgr",
  },
  {
    no: "04", label: "Live app", short: "An AI study assistant for ACCA: study planner, practice tests and tutoring in 40 languages.",
    title: "AccaMate",
    kind: "AI study assistant for ACCA students",
    summary:
      "A personal study companion for ACCA exams: instant answers to accounting questions, a study planner, practice tests and AI tutoring across every ACCA paper, in English and 39 more languages.",
    tags: ["ACCA", "AI tutoring", "Practice tests"],
    link: { href: "https://accamate.pages.dev/", label: "Open AccaMate" },
    mock: "accamate",
  },
  {
    no: "05", label: "Live app", short: "AI contract review: upload a contract and get a plain-English risk report in about 60 seconds.",
    title: "SignSafe",
    kind: "AI contract review · Udyam-registered enterprise",
    summary:
      "Upload a PDF or DOCX contract and SignSafe flags risky clauses, missing protections and unusual terms in plain English, with a clause-by-clause breakdown and a risk score. Built for Indian SMEs, freelancers and individuals, and run as my Udyam-registered software services business.",
    tags: ["AI", "Contract review", "SaaS"],
    link: { href: "https://www.signsafe.in/", label: "Open SignSafe" },
    mock: "signsafe",
  },  {
    no: "06", label: "Live app", short: "Interview practice with a live AI interviewer: paste the job and your CV, then get scored feedback.",
    title: "Vantage Interview Studio",
    kind: "Live AI interview practice · Gemini Live",
    summary:
      "Practise for an internship, trainee or first-job interview. Paste the job description and your CV, pick an interviewer such as an audit manager, and a lip-synced AI interviewer asks the questions real interviewers ask. It tracks eye contact and confidence on camera, then gives hiring-committee style feedback.",
    tags: ["Gemini Live", "Interview practice", "Feedback"],
    link: { href: "https://interviewme.pages.dev/", label: "Open Vantage" },
    mock: "agents",
  },
  {
    no: "07", label: "AI agents", short: "Agents that prepare the books from a folder of documents, then audit them for errors and fraud.",
    title: "Agentic bookkeeping and audit",
    kind: "React UI on an adapted mini-harness agent framework",
    summary:
      "Drop bank statements, invoices and support into a folder. In bookkeeping mode agents prepare a full set of statements. In audit mode they test the same population for errors, mistakes and signs of fraud. Accounting logic checked by hand.",
    tags: ["Agentic AI", "System prompts", "Fraud tests"],
    mock: "agents",
  },  {
    no: "08", label: "SaaS product", short: "Support agents that answer in Hinglish and Tanglish from a business's own documents.",
    title: "Multilingual AI support",
    kind: "Multi-tenant SaaS",
    summary:
      "Turns a small business's English catalogue, FAQs and help docs into guardrailed support agents that answer in regional and code-mixed languages like Hinglish and Tanglish, on a web widget and WhatsApp.",
    tags: ["Guardrails", "RAG", "WhatsApp", "SaaS"],
    mock: "support",
  },
  {
    no: "09", label: "Web app", short: "Who has paid, who owes and the total, for a 50-member football club.",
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
// Certificate files live in public/certificates (made from source/ by scripts/make-certs.mjs)
export type Cert = { href: string; thumb: string };
const cert = (slug: string, ext: "pdf" | "webp"): Cert => ({
  href: `/certificates/${slug}.${ext}`,
  thumb: `/certificates/${slug}-thumb.webp`,
});

export const simulations = [
  { org: "Goldman Sachs", title: "Internal Audit", date: "10 Sep 2026", detail: "Internal audit foundations; risk assessment in Global Banking and Markets.", cert: cert("goldman-sachs-internal-audit", "pdf") },
  { org: "EY", title: "Audit", date: "13 Aug 2026", detail: "Understanding the business, sustainability reporting, significant accounts, control and substantive testing.", cert: cert("ey-audit", "pdf") },
  { org: "Deloitte Australia", title: "Data Analytics", date: "10 Aug 2026", detail: "Data analysis and forensic technology.", cert: cert("deloitte-data-analytics", "pdf") },
];

export const certifications = [
  { title: "Pandas: Data Manipulation with Python", org: "Kaggle", date: "13 Aug 2026", cert: cert("kaggle-pandas", "webp") },
  { title: "AI Literacy Mission", org: "Qismat Foundation", date: "15 Aug 2026", cert: cert("ai-literacy-mission", "pdf") },
  { title: "AI For All: AI Appreciate", org: "Intel with CBSE, Digital India", date: "20 Oct 2025", cert: cert("intel-ai-appreciate", "webp") },
  { title: "AI For All: AI Aware", org: "Intel with CBSE, Digital India", date: "20 Oct 2025", cert: cert("intel-ai-aware", "webp") },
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