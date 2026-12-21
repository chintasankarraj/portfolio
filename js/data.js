/**
 * Portfolio Data — Resume + Full GitHub Analysis (github.com/chintasankarraj)
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Chinta Phani Sankara Srinivasa Raju",
    shortName: "Chintasankarraj",
    monogram: "CSR",
    role: "CS Undergraduate · AI Engineering, Full-Stack & Data Systems",
    email: "chintasankarraj@gmail.com",
    phone: "+91 8143469015",
    location: "Hyderabad, Telangana",
    status: "B.Tech CSE '27 · 11 Shipped Projects · Open to Collaborations",
    locationTimezone: "Asia/Kolkata",
    locationLabel: "Hyderabad, IN",
    bio: "I’m Chinta Phani Sankara Srinivasa Raju, a Computer Science undergraduate (9.03 CGPA) building real-time AI wealth & RAG platforms, zero-trust AI privacy tools, automated browser agents, and full-stack Next.js / FastAPI web apps.",
    narrative:
      "Pursuing my B.Tech in Computer Science and Engineering at GRIET, Hyderabad (2023–2027), I build practical, production-deployed software spanning TypeScript/Next.js interfaces, Python/FastAPI services, PostgreSQL/ChromaDB data pipelines, Playwright automation, and ML/RAG workflows — backed by strong fundamentals in DSA, OOP, DBMS, and software engineering.",
    metrics: [
      { value: "9.03", label: "B.Tech CGPA" },
      { value: "11", label: "GitHub Projects" },
      { value: "8", label: "Live Deployments" },
      { value: "9", label: "Certifications" },
    ],
  },

  focusAreas: {
    ai: {
      badge: "AI, RAG & FinTech",
      headline: "Grounded AI copilots, RAG pipelines & zero-trust privacy.",
      bullets: [
        "FinMatch AI v3.0: BM25F + TF-IDF search, pypdf & Gemini 3.5 Flash",
        "StuntDouble: RAM-only 2-way reversible secret masking for LLMs",
        "ShopWise AI & Aurora: ChromaDB RAG + multi-source ingestion",
      ],
      metric: "AI Engineering",
    },
    backend: {
      badge: "Full-Stack & APIs",
      headline: "Next.js 16, TypeScript, FastAPI & PostgreSQL / SQLite.",
      bullets: [
        "Next.js 16 & React 19 UIs paired with FastAPI, Express & Docker",
        "PostgreSQL (Neon/Supabase) & SQLite dual-database persistence",
        "Vitest, Pytest & unittest suites across pipelines and endpoints",
      ],
      metric: "8 Live Apps",
    },
    ml: {
      badge: "ML, Audio & Bots",
      headline: "Client/TS ML inference, Web Audio & browser automation.",
      bullets: [
        "YouTube InsightX v2.0: 200-tree Random Forest exported to TypeScript",
        "SkyCast & TabZen: Web Audio soundscapes + Canvas 2D radar/visuals",
        "UX Autopsy & Ticket Bot: Playwright Chromium agents & parsers",
      ],
      metric: "46+ GH Stars",
    },
  },

  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Gokaraju Rangaraju Institute of Engineering and Technology, Hyderabad",
    period: "2023 – 2027",
    cgpa: "9.03 / 10",
  },

  skillGroups: [
    {
      category: "Languages",
      items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "C"],
    },
    {
      category: "Frontend & Web",
      items: ["Next.js 16", "React 19", "HTML5", "CSS3", "Tailwind CSS", "Canvas 2D", "PWA"],
    },
    {
      category: "Backend & Data",
      items: ["FastAPI", "Node.js", "Express", "PostgreSQL", "MongoDB", "SQLite", "Docker"],
    },
    {
      category: "AI, ML & RAG",
      items: ["Google Gemini", "RAG", "ChromaDB", "BM25F / TF-IDF", "Scikit-learn", "Pandas", "pypdf"],
    },
    {
      category: "Automation & Viz",
      items: ["Playwright", "Pytest", "Vitest", "Recharts", "Plotly", "Chart.js", "Web Audio API"],
    },
    {
      category: "Tools & Core CS",
      items: ["Git", "GitHub", "Vercel", "DSA", "OOP", "DBMS", "OS", "Networks"],
    },
  ],

  certifications: [
    { name: "AWS Academy Cloud Foundations", issuer: "AWS Academy" },
    { name: "AWS Academy Graduate – Gen AI Foundations", issuer: "AWS Academy" },
    { name: "AWS Academy Graduate – ML for NLP", issuer: "AWS Academy" },
    { name: "Introduction to Networks", issuer: "Cisco Academy" },
    { name: "Introduction to Cybersecurity", issuer: "Cisco Academy" },
    { name: "Android Developer Virtual Internship", issuer: "EduSkills" },
    { name: "Generative AI Virtual Internship", issuer: "EduSkills" },
    { name: "Node.js (Intermediate)", issuer: "HackerRank" },
    { name: "Node.js (Basic)", issuer: "HackerRank" },
  ],

  projects: [
    {
      id: "finmatch-ai",
      title: "FinMatch AI v3.0",
      category: "AI & Data",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "Real-time wealth discovery, 1Y/3Y/5Y historical backtesting, Step-Up SIP planner & grounded Gemini RAG copilot.",
      summary:
        "Full-stack financial intelligence platform syncing live AMFI India mutual funds (53+ schemes), Yahoo Finance ETFs/stocks, and USD/INR FX. Combines hybrid BM25F + TF-IDF semantic search, 1Y/3Y/5Y Sharpe/Alpha/Beta/Drawdown backtesting, correlation heatmaps, pypdf factsheet parsing, PostgreSQL/SQLite persistence, Telegram alerts, and a grounded Gemini 3.5 Flash Lite copilot.",
      challenge:
        "Retail investors juggle fragmented NAV feeds, unverified return claims, and disconnected spreadsheets for goal planning, overlap checks, and tax estimates.",
      solution:
        "Engineered a FastAPI + PostgreSQL/SQLite engine with sub-5ms BM25F + TF-IDF search, strict non-guarantee guardrails, live AMFI/Yahoo sync, Step-Up SIP & FY 2024–25 India capital gains modeling, and an offline RAG fallback.",
      impact: [
        "AMFI + Yahoo Finance live sync",
        "1Y/3Y/5Y Sharpe & Drawdown",
        "PostgreSQL + SQLite + pypdf",
      ],
      stack: ["Python", "FastAPI", "PostgreSQL", "SQLite", "Gemini 3.5 Flash", "BM25F / RAG", "pypdf"],
      liveUrl: "",
      repoUrl: "https://github.com/chintasankarraj/finmatch-ai",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <defs>
            <linearGradient id="finGrad" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="var(--accent-2)" stop-opacity="0.06"/>
            </linearGradient>
          </defs>
          <rect width="480" height="280" rx="14" fill="url(#finGrad)"/>
          <rect x="30" y="30" width="420" height="220" rx="12" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <text x="50" y="56" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">FINMATCH v3.0 · AMFI + YAHOO LIVE</text>
          <text x="330" y="56" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="10">₹ INR ↔ $ USD</text>
          <line x1="30" y1="70" x2="450" y2="70" stroke="var(--border)"/>

          <rect x="50" y="86" width="120" height="44" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="64" y="104" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" opacity="0.65">5Y CAGR</text>
          <text x="64" y="122" fill="var(--accent-2)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="15">+18.4%</text>

          <rect x="180" y="86" width="120" height="44" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="194" y="104" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" opacity="0.65">SHARPE RATIO</text>
          <text x="194" y="122" fill="var(--accent)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="15">1.42</text>

          <rect x="310" y="86" width="120" height="44" rx="8" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="1.1"/>
          <text x="324" y="104" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9">FIT SCORE</text>
          <text x="324" y="122" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="15">92 / 100</text>

          <path d="M54 216 L114 202 L170 206 L228 172 L286 178 L348 148 L426 128" stroke="var(--accent-2)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M54 216 L114 202 L170 206 L228 172 L286 178 L348 148 L426 128 L426 232 L54 232 Z" fill="var(--accent-2)" opacity="0.12"/>
          <path d="M54 222 L114 214 L170 218 L228 196 L286 198 L348 180 L426 168" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="4 4"/>
          <circle cx="426" cy="128" r="5" fill="var(--accent-2)" stroke="var(--surface-elevated)" stroke-width="2"/>
        </svg>
      `,
    },
    {
      id: "stuntdouble",
      title: "StuntDouble",
      category: "Security & Automation",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "2-way zero-trust AI privacy airlock — mask real secrets locally before sending prompts to ChatGPT, Claude, or Gemini.",
      summary:
        "Built a 100% client-side, RAM-only web app for locked-down environments with zero extensions or persistence. Detects credentials via Shannon entropy, Luhn-validated cards, PII, and SQL/JSON identifiers, replacing them with reversible tokens and restoring AI responses locally in one click.",
      challenge:
        "Developers on corporate laptops cannot install browser extensions yet risk leaking API keys, database URIs, SQL table names, and PII into third-party LLMs.",
      solution:
        "Engineered a TypeScript multi-format detection engine with volatile RAM mappings, highlight-to-mask, instant Esc panic wipe, and a 20-case multi-domain precision/recall benchmark suite in Vitest.",
      impact: [
        "100% client-side RAM-only",
        "20-case benchmark suite",
        "2-way bijective restore",
      ],
      stack: ["TypeScript", "React 19", "Vite", "Tailwind CSS", "Vitest", "Motion"],
      liveUrl: "https://stuntdouble-beryl.vercel.app",
      repoUrl: "https://github.com/chintasankarraj/stuntdouble",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <defs>
            <linearGradient id="stuntGrad" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="var(--accent-2)" stop-opacity="0.06"/>
            </linearGradient>
          </defs>
          <rect width="480" height="280" rx="14" fill="url(#stuntGrad)"/>
          <rect x="34" y="40" width="174" height="200" rx="12" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <text x="50" y="66" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">LOCAL PROMPT</text>
          <rect x="50" y="82" width="142" height="24" rx="6" fill="rgba(251, 138, 112, 0.16)" stroke="#fb8a70"/>
          <text x="60" y="98" fill="#fb8a70" font-family="JetBrains Mono, monospace" font-size="10">sk-live-94f...a21</text>
          <rect x="50" y="118" width="142" height="24" rx="6" fill="rgba(var(--accent-rgb), 0.14)" stroke="var(--accent)"/>
          <text x="60" y="134" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">postgres://prod</text>
          <rect x="50" y="154" width="142" height="24" rx="6" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="60" y="170" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="10" opacity="0.75">SELECT * FROM users</text>
          <text x="50" y="218" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" opacity="0.55">ESC = RAM Panic Wipe</text>

          <path d="M214 140 L266 140" stroke="var(--accent-2)" stroke-width="2.4" stroke-dasharray="4 4"/>
          <circle cx="240" cy="140" r="17" fill="var(--surface-elevated)" stroke="var(--accent-2)" stroke-width="1.6"/>
          <path d="M240 131 L248 135 V141 C248 146 244 149 240 151 C236 149 232 146 232 141 V135 Z" stroke="var(--accent-2)" stroke-width="1.5"/>

          <rect x="272" y="40" width="174" height="200" rx="12" fill="var(--surface-elevated)" stroke="var(--accent-2)" stroke-width="1.4"/>
          <text x="288" y="66" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="10">SAFE LLM PAYLOAD</text>
          <rect x="288" y="82" width="142" height="24" rx="6" fill="var(--surface-2)" stroke="var(--accent-2)"/>
          <text x="298" y="98" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="10">[API_KEY_1]</text>
          <rect x="288" y="118" width="142" height="24" rx="6" fill="var(--surface-2)" stroke="var(--accent-2)"/>
          <text x="298" y="134" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="10">[DB_URI_1]</text>
          <rect x="288" y="154" width="142" height="24" rx="6" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="298" y="170" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="10" opacity="0.85">FROM [TABLE_1]</text>
          <text x="288" y="218" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9">1-Click Local Restore</text>
        </svg>
      `,
    },
    {
      id: "youtube-insightx",
      title: "YouTube InsightX v2.0",
      category: "AI & Data",
      year: "2026",
      stars: 13,
      isFork: false,
      tagline:
        "Vercel-native Next.js 16 YouTube trending intelligence (13★) with pure-TypeScript 200-tree Random Forest ML & Gemini 3.5 Flash insights.",
      summary:
        "Rebuilt from a Streamlit prototype into a Next.js 16 (App Router) + TypeScript + Recharts 3 intelligence workspace with zero Python backend required. Runs a 200-tree Random Forest virality model in pure TypeScript, generates Gemini 3.5 Flash Lite creator strategy reports, and resolves 33 global markets via edge geolocation.",
      challenge:
        "Running Scikit-learn models on a separate Python server added deployment latency and cold starts, while single-region views missed global trend shifts.",
      solution:
        "Exported the 200-tree RandomForestClassifier & StandardScaler to JSON for sub-millisecond TypeScript inference, added Recharts 3 analytics, Gemini 3.5 Flash Lite SSR reports with deterministic fallbacks, and 33-market edge geo-detection.",
      impact: [
        "13 GitHub Stars",
        "Next.js 16 + Pure-TS ML",
        "33 Global Markets",
      ],
      stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Recharts 3", "Gemini 3.5 Flash", "Random Forest (TS)"],
      liveUrl: "https://yta-insightx-chintasankarraj.streamlit.app/",
      repoUrl: "https://github.com/chintasankarraj/YouTube-InsightX",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <rect x="30" y="30" width="420" height="220" rx="12" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.2"/>
          <rect x="52" y="50" width="120" height="38" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="66" y="73" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11">Velocity +4.2x</text>
          <rect x="184" y="50" width="126" height="38" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="198" y="73" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="11">200-Tree TS ML</text>
          <rect x="322" y="50" width="106" height="38" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="336" y="73" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="11">33 Markets</text>

          <path d="M56 210 L114 196 L168 202 L222 152 L278 164 L334 118 L394 98 L424 84" stroke="var(--accent-2)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M56 210 L114 196 L168 202 L222 152 L278 164 L334 118 L394 98 L424 84 L424 226 L56 226 Z" fill="var(--accent-2)" opacity="0.12"/>
          <circle cx="334" cy="118" r="5" fill="var(--accent)" stroke="var(--surface-elevated)" stroke-width="2.5"/>
          <circle cx="424" cy="84" r="5" fill="var(--accent-2)" stroke="var(--surface-elevated)" stroke-width="2.5"/>
        </svg>
      `,
    },
    {
      id: "shopwise-ai",
      title: "ShopWise AI",
      category: "Web & Full-Stack",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "Buying-decision intelligence for 6 Amazon electronics categories with NanoReview/Wiki spec enrichment, ChromaDB RAG & Gemini.",
      summary:
        "Paste any Amazon link (`amzn.in`/`amzn.to` or mobile share) across smartphones, laptops, tablets, TVs, headphones, and smartwatches to get a deterministic 0–100 hardware score (`BUY / CONSIDER / AVOID`), multi-source verified specs (HW Catalog, NanoReview, Wikipedia), ChromaDB RAG & offline review synthesis, INR price-tier analysis, and side-by-side comparison.",
      challenge:
        "Seller listings frequently include bogus placeholder specs (`0.1 GB` RAM, `Unknown` CPU) and noisy reviews across multiple electronics categories.",
      solution:
        "Built a Next.js 16 + FastAPI telemetry dashboard with `spec_enricher.py` filtering bogus placeholders and enriching missing specs from a local hardware catalog, live NanoReview tables, and Wikipedia API.",
      impact: [
        "6 product categories",
        "NanoReview + Wiki enrichment",
        "Live on Vercel",
      ],
      stack: ["Next.js 16", "TypeScript", "FastAPI", "Python", "Google Gemini", "ChromaDB"],
      liveUrl: "https://shop-wise-ai-cyan.vercel.app",
      repoUrl: "https://github.com/chintasankarraj/ShopWise-AI",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <rect x="34" y="34" width="194" height="212" rx="12" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="1.4"/>
          <rect x="52" y="54" width="92" height="10" rx="5" fill="var(--accent)"/>
          <rect x="52" y="76" width="154" height="8" rx="4" fill="currentColor" opacity="0.28"/>
          <rect x="52" y="96" width="158" height="44" rx="8" fill="var(--surface-2)" stroke="var(--border-strong)"/>
          <rect x="64" y="109" width="76" height="6" rx="3" fill="currentColor" opacity="0.8"/>
          <rect x="64" y="122" width="120" height="6" rx="3" fill="var(--accent-2)" opacity="0.75"/>
          <rect x="52" y="152" width="158" height="36" rx="8" fill="rgba(var(--accent-rgb), 0.14)" stroke="var(--accent)"/>
          <text x="131" y="174" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11">BUY · Score 94/100</text>
          <rect x="52" y="202" width="104" height="24" rx="12" fill="var(--accent)" opacity="0.9"/>

          <rect x="248" y="34" width="198" height="212" rx="12" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <rect x="266" y="54" width="110" height="10" rx="5" fill="var(--accent-2)"/>
          <rect x="266" y="78" width="162" height="66" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="280" y="103" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="10" opacity="0.85">NanoReview + RAG</text>
          <rect x="280" y="114" width="130" height="6" rx="3" fill="currentColor" opacity="0.45"/>
          <rect x="280" y="126" width="96" height="6" rx="3" fill="currentColor" opacity="0.3"/>
          <rect x="266" y="158" width="162" height="12" rx="6" fill="var(--surface-2)"/>
          <rect x="266" y="158" width="134" height="12" rx="6" fill="var(--accent-2)" opacity="0.8"/>
          <rect x="266" y="182" width="162" height="12" rx="6" fill="var(--surface-2)"/>
          <rect x="266" y="182" width="112" height="12" rx="6" fill="var(--accent)" opacity="0.8"/>
          <rect x="266" y="206" width="162" height="12" rx="6" fill="var(--surface-2)"/>
          <rect x="266" y="206" width="146" height="12" rx="6" fill="currentColor" opacity="0.55"/>
        </svg>
      `,
    },
    {
      id: "ux-autopsy",
      title: "UX Autopsy",
      category: "AI & Data",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "Production-hardened Playwright UX testing agent driving real Chromium browsers to diagnose friction with screenshot evidence.",
      summary:
        "Built a TypeScript/React + FastAPI + Playwright platform where synthetic personas (Budget Shopper, Impatient User, Confused Beginner, Power User, Mobile User) attempt plain-English tasks in headless Chromium, producing deterministic UX scores, interactive UI timelines, and Docker/Railway deployment configs.",
      challenge:
        "Manual usability testing is slow and LLMs left unchecked hallucinate UX verdicts without hard evidence from real browser interactions.",
      solution:
        "Restricted the agent to whitelisted element-ID actions in headless Chromium, captured step-by-step screenshots and native dialogs, computed deterministic UX scores, and packaged with Docker + Railway/Render configs.",
      impact: [
        "Real Playwright Chromium",
        "Deterministic UX scoring",
        "Docker + Railway ready",
      ],
      stack: ["TypeScript", "React", "Python", "FastAPI", "Playwright", "Google Gemini", "Docker"],
      liveUrl: "",
      repoUrl: "https://github.com/chintasankarraj/ux-autopsy",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <rect x="32" y="32" width="416" height="216" rx="12" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <circle cx="54" cy="52" r="4" fill="#fb8a70"/><circle cx="68" cy="52" r="4" fill="var(--accent)"/><circle cx="82" cy="52" r="4" fill="var(--accent-2)"/>
          <text x="108" y="56" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="10" opacity="0.6">chromium://session-autopsy</text>
          <line x1="32" y1="68" x2="448" y2="68" stroke="var(--border)"/>

          <rect x="52" y="86" width="166" height="142" rx="10" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="68" y="110" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">FRICTION TIMELINE</text>
          <circle cx="72" cy="134" r="4" fill="var(--accent-2)"/><rect x="86" y="130" width="112" height="7" rx="3.5" fill="currentColor" opacity="0.7"/>
          <circle cx="72" cy="160" r="4" fill="#fb8a70"/><rect x="86" y="156" width="96" height="7" rx="3.5" fill="#fb8a70" opacity="0.8"/>
          <circle cx="72" cy="186" r="4" fill="var(--accent)"/><rect x="86" y="182" width="118" height="7" rx="3.5" fill="currentColor" opacity="0.5"/>
          <text x="68" y="214" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="9">Screenshot + Dialog Log</text>

          <rect x="234" y="86" width="194" height="142" rx="10" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="1.2"/>
          <text x="252" y="112" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="13">UX Score: 78 / 100</text>
          <rect x="252" y="128" width="156" height="10" rx="5" fill="var(--surface-elevated)"/>
          <rect x="252" y="128" width="122" height="10" rx="5" fill="var(--accent-2)"/>
          <text x="252" y="160" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">Persona: Impatient User</text>
          <rect x="252" y="174" width="156" height="36" rx="7" fill="rgba(var(--accent-rgb), 0.12)" stroke="var(--accent)"/>
          <text x="330" y="196" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5">2x Backtrack · Dead-End</text>
        </svg>
      `,
    },
    {
      id: "skycast-weather-dashboard",
      title: "SkyCast Weather Cockpit",
      category: "Web & Full-Stack",
      year: "2026",
      stars: 12,
      isFork: false,
      tagline:
        "Atmospheric Bento weather cockpit (12★) with radar map, UV/moon metrics, inline 3-hour forecasts, Web Audio soundscapes & snow particles.",
      summary:
        "Upgraded into an atmospheric floating-glass Bento weather dashboard featuring an interactive radar map, UV & moon phase telemetry, inline 5-day 3-hour forecast breakdowns, Web Audio weather soundscapes, crystalline snow-zone particle effects, live tab title updates, AQI, and geolocation.",
      challenge:
        "Combining radar, AQI, hourly 3-hour curves, 5-day outlooks, and ambient audio feedback into a fast zero-framework dashboard.",
      solution:
        "Built a modular Vanilla JS Bento cockpit integrating OpenWeather telemetry, Chart.js trend lines, Web Audio procedural weather soundscapes, and adaptive particle animations deployed on Vercel.",
      impact: [
        "12 GitHub Stars",
        "Radar + Web Audio + UV/Moon",
        "Live on Vercel",
      ],
      stack: ["JavaScript", "HTML5", "CSS3", "Web Audio API", "Chart.js", "OpenWeather API"],
      liveUrl: "https://skycast-swart-six.vercel.app",
      repoUrl: "https://github.com/chintasankarraj/SkyCast-Weather-Dashboard",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <circle cx="146" cy="112" r="44" fill="var(--accent)" opacity="0.24"/>
          <circle cx="146" cy="112" r="24" fill="var(--accent)"/>
          <rect x="92" y="122" width="132" height="46" rx="23" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.4"/>
          <text x="275" y="110" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="40">29°C</text>
          <text x="275" y="136" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="11">Radar · UV · Moon · AQI</text>
          <text x="275" y="156" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">Web Audio Soundscape ♪</text>
          <path d="M52 224 C120 198, 178 232, 244 202 C310 172, 368 210, 428 186" stroke="var(--accent-2)" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="244" cy="202" r="4.5" fill="var(--accent)"/>
          <circle cx="428" cy="186" r="4.5" fill="var(--accent-2)"/>
        </svg>
      `,
    },
    {
      id: "aurora-ingestion",
      title: "Aurora Ingestion Pipeline",
      category: "AI & Data",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "Standalone Python external data ingestion pipeline feeding multi-source content into Aurora's Obsidian & ChromaDB brain.",
      summary:
        "Bridges Email, Web pages, PDFs, YouTube, RSS, and Google Drive into structured YAML-frontmatter Markdown notes, managing attachments and preventing duplicate ingestions via SQLite content-hash tracking for downstream ChromaDB indexing.",
      challenge:
        "Knowledge vaults quickly accumulate duplicates and inconsistent formatting when ingesting from diverse web and document channels.",
      solution:
        "Architected a BaseSource connector framework with SQLite deduplication (`UNCHANGED / NEW / CHANGED`), Markdown conversion utilities, CLI orchestration, and Pytest connector tests.",
      impact: [
        "6 source connectors",
        "SQLite hash dedup",
        "ChromaDB-ready output",
      ],
      stack: ["Python", "SQLite", "ChromaDB", "REST APIs", "Pytest"],
      liveUrl: "",
      repoUrl: "https://github.com/chintasankarraj/aurora-ingestion",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <defs>
            <linearGradient id="auroraGrad" x1="0" y1="0" x2="480" y2="280" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.2"/>
              <stop offset="100%" stop-color="var(--accent-2)" stop-opacity="0.06"/>
            </linearGradient>
          </defs>
          <rect width="480" height="280" rx="14" fill="url(#auroraGrad)"/>
          <g opacity="0.22" stroke="currentColor" stroke-width="0.75">
            <path d="M0 70H480M0 140H480M0 210H480M120 0V280M240 0V280M360 0V280"/>
          </g>
          <path d="M126 64 C180 64, 172 140, 224 140" stroke="var(--accent)" stroke-width="2"/>
          <path d="M126 140 L224 140" stroke="var(--accent-2)" stroke-width="2.2"/>
          <path d="M126 216 C180 216, 172 140, 224 140" stroke="var(--accent)" stroke-width="2" opacity="0.8"/>
          <path d="M312 140 L356 140" stroke="var(--accent-2)" stroke-width="2.4" stroke-dasharray="5 4"/>

          <rect x="34" y="42" width="92" height="44" rx="9" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <text x="80" y="68" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="11">PDF / Web</text>

          <rect x="34" y="118" width="92" height="44" rx="9" fill="var(--surface-elevated)" stroke="var(--accent-2)" stroke-width="1.3"/>
          <text x="80" y="144" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="11">RSS / YT</text>

          <rect x="34" y="194" width="92" height="44" rx="9" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <text x="80" y="220" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="11">Mail / Drive</text>

          <rect x="206" y="106" width="110" height="68" rx="12" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="1.6"/>
          <circle cx="224" cy="126" r="5" fill="var(--accent)"/>
          <text x="261" y="144" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="12">Aurora CLI</text>
          <text x="261" y="160" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">Deduplicate</text>

          <rect x="354" y="106" width="96" height="68" rx="12" fill="var(--surface-elevated)" stroke="var(--accent-2)" stroke-width="1.5"/>
          <text x="402" y="136" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="12">Obsidian</text>
          <text x="402" y="154" text-anchor="middle" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="10">+ ChromaDB</text>
        </svg>
      `,
    },
    {
      id: "tabzen",
      title: "TabZen",
      category: "Web & Full-Stack",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "Zero-dependency PWA mindful focus companion with Web Audio synthesis, 60Hz Canvas visualizers & 85/85 passing tests.",
      summary:
        "Combines procedural mathematical sound synthesis (Tibetan singing bowls, ocean surf, alpha binaural beats, 8D spatial audio), adaptive 60Hz Canvas 2D sacred mandala & organic orb visualizers, Pomodoro deep-work sprints, and local analytics.",
      challenge:
        "Most focus apps rely on heavy streaming audio files and frameworks, draining battery and failing offline.",
      solution:
        "Built an installable Vanilla JS PWA synthesizing all ambient soundscapes procedurally via Web Audio API and rendering adaptive Canvas 2D geometry with idle throttling and 85 automated tests.",
      impact: [
        "85/85 tests passing",
        "Web Audio + Canvas 2D",
        "Installable offline PWA",
      ],
      stack: ["JavaScript", "Canvas 2D", "Web Audio API", "PWA", "HTML5 / CSS3"],
      liveUrl: "https://tabzen-brown.vercel.app",
      repoUrl: "https://github.com/chintasankarraj/tabzen",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <circle cx="240" cy="140" r="88" stroke="var(--accent-2)" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.65"/>
          <circle cx="240" cy="140" r="62" stroke="var(--accent)" stroke-width="1.8" opacity="0.8"/>
          <circle cx="240" cy="140" r="36" fill="rgba(var(--accent-rgb), 0.18)" stroke="var(--accent)" stroke-width="1.5"/>
          <circle cx="240" cy="140" r="10" fill="var(--accent-2)"/>
          <path d="M52 222 Q90 198 128 222 T204 222 T280 222 T356 222 T428 222" stroke="var(--accent-2)" stroke-width="1.6" opacity="0.6"/>
          <text x="240" y="34" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">4-7-8 BREATH · ALPHA BINAURAL · 25:00 FOCUS</text>
        </svg>
      `,
    },
    {
      id: "movie-ticket-bot",
      title: "Movie Ticket Bot",
      category: "Security & Automation",
      year: "2026",
      stars: 0,
      isFork: false,
      tagline:
        "Automated Playwright showtime monitor with cloud state persistence, resilience tests & a React/Recharts dashboard.",
      summary:
        "Continuously monitors theatre booking pages for newly opened midnight/premiere showtimes, deduplicates seen shows in cloud JSON state, triggers instant alerts, and surfaces monitoring telemetry in a React + TypeScript + Recharts frontend.",
      challenge:
        "High-demand movie premiere bookings sell out within minutes and dynamic booking DOMs break brittle HTML scrapers.",
      solution:
        "Built a Playwright-based monitor and structured showtime parser backed by automated resilience, persistence, and security test suites plus a live Vercel dashboard.",
      impact: [
        "Playwright automation",
        "4 test suites included",
        "React + Recharts UI",
      ],
      stack: ["Python", "Playwright", "TypeScript", "React", "Recharts", "Vite"],
      liveUrl: "https://movie-ticket-bot-six.vercel.app",
      repoUrl: "https://github.com/chintasankarraj/movie-ticket-bot",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <rect x="44" y="48" width="392" height="184" rx="14" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="1.4"/>
          <circle cx="44" cy="140" r="16" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="1.4"/>
          <circle cx="436" cy="140" r="16" fill="var(--surface-2)" stroke="var(--accent)" stroke-width="1.4"/>
          <line x1="158" y1="62" x2="158" y2="218" stroke="var(--border-strong)" stroke-dasharray="5 5"/>
          <text x="100" y="132" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11">IMAX 2D</text>
          <text x="100" y="152" text-anchor="middle" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="16">00:15</text>
          <text x="190" y="92" fill="var(--accent-2)" font-family="JetBrains Mono, monospace" font-size="10">STATUS: NEW SHOW DETECTED</text>
          <rect x="190" y="108" width="214" height="34" rx="8" fill="var(--surface-2)" stroke="var(--accent-2)"/>
          <text x="206" y="129" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="11">Alert Dispatched · 0.4s</text>
          <rect x="190" y="158" width="102" height="44" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="204" y="184" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">Cloud Sync</text>
          <rect x="302" y="158" width="102" height="44" rx="8" fill="var(--surface-2)" stroke="var(--border)"/>
          <text x="316" y="184" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="10">Pytest OK</text>
        </svg>
      `,
    },
    {
      id: "bot-trip",
      title: "BOT-TRIP",
      category: "Web & Full-Stack",
      year: "2026",
      stars: 8,
      isFork: true,
      tagline:
        "Invite-only trip memory vault (8★) built with React, Express, MongoDB & private Google Drive media streaming.",
      summary:
        "A private travel memory archive supporting invite-code registration, JWT auth, original-quality photo/video uploads to Google Drive, range-aware video streaming, automatic thumbnail generation, masonry galleries, and social likes/comments.",
      challenge:
        "Sharing original-resolution travel videos and photos privately among friends without hitting expensive cloud storage limits.",
      solution:
        "Integrated Google Drive API folder automation behind Express JWT middleware with short-lived media tokens, range-aware video streaming, and a responsive React masonry UI.",
      impact: [
        "8 GitHub Stars",
        "Range-aware video stream",
        "Live on Vercel",
      ],
      stack: ["React", "Node.js", "Express", "MongoDB", "Google Drive API", "JWT"],
      liveUrl: "https://bot-trip-frontend.vercel.app/",
      repoUrl: "https://github.com/chintasankarraj/BOT-TRIP",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <rect x="36" y="34" width="124" height="104" rx="10" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="1.3"/>
          <rect x="36" y="150" width="124" height="96" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)"/>
          <rect x="176" y="34" width="132" height="132" rx="10" fill="var(--surface-elevated)" stroke="var(--accent-2)" stroke-width="1.3"/>
          <circle cx="242" cy="100" r="20" fill="rgba(110, 231, 249, 0.16)" stroke="var(--accent-2)"/>
          <polygon points="237,92 237,108 251,100" fill="var(--accent-2)"/>
          <rect x="176" y="178" width="132" height="68" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)"/>
          <rect x="324" y="34" width="120" height="212" rx="10" fill="var(--surface-elevated)" stroke="var(--border-strong)"/>
          <text x="342" y="64" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="10">TRIP VAULT</text>
          <rect x="342" y="80" width="84" height="8" rx="4" fill="currentColor" opacity="0.65"/>
          <rect x="342" y="98" width="64" height="8" rx="4" fill="currentColor" opacity="0.35"/>
          <rect x="342" y="196" width="84" height="26" rx="13" fill="var(--accent)" opacity="0.85"/>
        </svg>
      `,
    },
    {
      id: "rtrp-project",
      title: "RTRP Price Comparison",
      category: "Web & Full-Stack",
      year: "2025",
      stars: 13,
      isFork: true,
      tagline:
        "E-commerce price comparison web application (13★) built as part of the Real-Time Research Project.",
      summary:
        "A collaborative full-stack price comparison storefront deployed on Vercel allowing users to browse products and compare e-commerce pricing across listings.",
      challenge:
        "Helping shoppers quickly compare identical electronics and consumer listings without jumping across multiple tabs.",
      solution:
        "Built a Node.js-backed e-commerce comparison interface with unified product cards and live deployment on Vercel.",
      impact: [
        "13 GitHub Stars",
        "Live on Vercel",
        "Team RTRP Build",
      ],
      stack: ["JavaScript", "Node.js", "HTML5", "CSS3", "Vercel"],
      liveUrl: "https://rtrp-project.vercel.app",
      repoUrl: "https://github.com/chintasankarraj/RTRP-project",
      artwork: `
        <svg viewBox="0 0 480 280" fill="none" xmlns="http://www.w3.org/2000/svg" class="project-svg">
          <rect width="480" height="280" rx="14" fill="var(--surface-2)"/>
          <rect x="44" y="48" width="182" height="184" rx="12" fill="var(--surface-elevated)" stroke="var(--border-strong)" stroke-width="1.3"/>
          <text x="64" y="80" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="11" opacity="0.7">STORE A</text>
          <text x="64" y="122" fill="currentColor" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="26">$429</text>
          <rect x="64" y="148" width="140" height="8" rx="4" fill="currentColor" opacity="0.25"/>
          <rect x="64" y="166" width="110" height="8" rx="4" fill="currentColor" opacity="0.18"/>

          <rect x="254" y="48" width="182" height="184" rx="12" fill="var(--surface-elevated)" stroke="var(--accent)" stroke-width="1.6"/>
          <text x="274" y="80" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="11">BEST MATCH</text>
          <text x="274" y="122" fill="var(--accent)" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="26">$389</text>
          <rect x="274" y="148" width="140" height="8" rx="4" fill="var(--accent-2)" opacity="0.55"/>
          <rect x="274" y="184" width="112" height="26" rx="13" fill="var(--accent)"/>
        </svg>
      `,
    },
  ],

  experience: [
    {
      period: "Apr 2025 — Present",
      role: "Event Manager",
      company: "FSW GRIET",
      location: "Hyderabad, India",
      summary:
        "Coordinated technical workshops and institutional events involving 100+ participants, overseeing end-to-end logistics, speaker coordination, and technical operations.",
      highlights: ["100+ Participants", "Technical Workshops", "Operations"],
    },
    {
      period: "Oct 2023 — Present",
      role: "Member, Cloud & AI",
      company: "SDC SB GRIET",
      location: "Hyderabad, India",
      summary:
        "Participated in hands-on learning across AWS Cloud, networking, virtualization, and Generative AI, with practical exposure to Google Cloud and Vertex AI.",
      highlights: ["AWS Cloud", "Generative AI", "Google Cloud & Vertex AI"],
    },
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/chintasankarraj" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/chintasankarraj/" },
  ],
};
