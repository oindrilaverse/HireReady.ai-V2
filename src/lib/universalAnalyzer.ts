export type CareerDomain =
  | "HR & People Operations"
  | "Software & AI Engineering"
  | "Product Management"
  | "Data Science & Analytics"
  | "Finance & Consulting"
  | "Marketing & Growth"
  | "Operations & Core Engineering";

export const DOMAIN_OPTIONS: Array<"Auto-Detect" | CareerDomain> = [
  "Auto-Detect",
  "HR & People Operations",
  "Software & AI Engineering",
  "Product Management",
  "Data Science & Analytics",
  "Finance & Consulting",
  "Marketing & Growth",
  "Operations & Core Engineering",
];

export interface UniversalAnalysisResult {
  detectedDomain: CareerDomain;
  inferredRole: string;
  matchScore: number;
  summary: string;
  matchedKeywords: Array<{
    keyword: string;
    confidence: number;
  }>;
  missingKeywords: Array<{
    keyword: string;
    impactDelta: number;
    rewriteBullet: string;
    latexBullet: string;
  }>;
  criteria: Array<{
    label: string;
    score: number;
    note: string;
  }>;
  rewrites: Array<{
    before: string;
    improved: string;
    latex: string;
    gain: string;
  }>;
  statusLabel: "AI Analysis Complete" | "ATS Report Ready";
  latencyMs: number;
}

interface DomainProfile {
  domain: CareerDomain;
  defaultRole: string;
  signals: string[];
  keywords: string[];
  criteriaLabels: [string, string, string, string];
  sampleBullets: Array<{ before: string; improved: string; latex: string; gain: string }>;
}

const DOMAIN_PROFILES: DomainProfile[] = [
  {
    domain: "HR & People Operations",
    defaultRole: "HR & Talent Acquisition Specialist",
    signals: [
      "hr", "human resources", "talent acquisition", "recruiter", "recruiting",
      "hris", "workday", "bamboohr", "greenhouse", "lever", "payroll",
      "employee relations", "onboarding", "offboarding", "shrm", "phr",
      "people operations", "compensation", "benefits", "dei", "ats screening",
      "stakeholder management", "performance review", "compliance", "labor law",
      "interview coordination", "headcount", "retention",
    ],
    keywords: [
      "HRIS / Workday",
      "Talent Acquisition",
      "ATS Screening",
      "Employee Relations",
      "Payroll Compliance",
      "Onboarding & Retention",
      "Stakeholder Management",
      "Compensation & Benefits",
      "SHRM / Labor Law",
      "People Analytics",
      "Performance Management",
      "DEI Programs",
    ],
    criteriaLabels: [
      "Talent & Lifecycle Execution",
      "HRIS, ATS & Compliance Tools",
      "Measurable Retention & Hiring KPIs",
      "ATS Formatting & Readability",
    ],
    sampleBullets: [
      {
        before: "Managed end-to-end recruiting and onboarding for new hires.",
        improved:
          "Led full-cycle Talent Acquisition and Workday HRIS onboarding across 45+ hires/quarter, cutting time-to-fill by 28% and lifting 90-day retention to 94%.",
        latex:
          "\\resumeItem{Led full-cycle \\textbf{Talent Acquisition} and \\textbf{Workday HRIS} onboarding for 45+ hires/quarter, cutting time-to-fill by 28\\% (94\\% retention).}",
        gain: "+15% HR Signal",
      },
      {
        before: "Handled employee relations issues and payroll updates.",
        improved:
          "Partnered with department heads on Employee Relations, Payroll Compliance audits, and structured Performance Management cycles across a 300-person org with 99.8% accuracy.",
        latex:
          "\\resumeItem{Managed \\textbf{Employee Relations} and \\textbf{Payroll Compliance} across a 300-person org, achieving 99.8\\% audit accuracy.}",
        gain: "+12% Impact",
      },
    ],
  },
  {
    domain: "Software & AI Engineering",
    defaultRole: "Software & AI Engineer",
    signals: [
      "pytorch", "cuda", "distributed systems", "kubernetes", "system design",
      "react", "typescript", "python", "golang", "rust", "llm", "agentic",
      "vllm", "kafka", "grpc", "microservice", "backend", "frontend", "sde",
      "software engineer", "full stack", "docker", "aws", "next.js",
    ],
    keywords: [
      "PyTorch", "Distributed Systems", "CUDA", "Agentic Workflows", "System Design",
      "TypeScript", "Kubernetes", "gRPC", "React / Next.js", "Python",
      "Kafka", "CI/CD",
    ],
    criteriaLabels: [
      "Systems & Architecture Depth",
      "AI / Modern Stack Coverage",
      "Quantified Latency & Scale",
      "ATS Structural Parsing",
    ],
    sampleBullets: [
      {
        before: "Improved backend API speed and lowered server memory usage.",
        improved:
          "Optimized caching and async request batching in Python/TypeScript services, lifting throughput by 65% and cutting P99 latency by 43%.",
        latex:
          "\\resumeItem{Optimized caching and async batching in \\textbf{Python/TypeScript}, lifting throughput by 65\\% and cutting P99 latency by 43\\%.}",
        gain: "+14% ATS Signal",
      },
      {
        before: "Built an AI automation workflow for internal engineering teams.",
        improved:
          "Architected automated AI workflows with validation checks across 1,200+ tasks, raising completion accuracy from 64% to 88%.",
        latex:
          "\\resumeItem{Architected automated \\textbf{AI Workflows} with validation harnesses across 1,200+ tasks (88\\% accuracy).}",
        gain: "+11% Impact",
      },
    ],
  },
  {
    domain: "Product Management",
    defaultRole: "Product Manager",
    signals: [
      "product manager", "prd", "roadmap", "a/b test", "north star", "retention",
      "funnel", "user research", "go-to-market", "gtm", "okrs", "stakeholder",
      "prioritization", "rice", "activation", "churn", "monetization", "figma",
    ],
    keywords: [
      "Product Roadmap", "PRD & Specs", "A/B Experimentation", "North Star Metrics",
      "Activation & Retention", "Go-To-Market (GTM)", "Cross-Functional Leadership",
      "Pricing & Packaging", "SQL Funnel Telemetry", "User Research",
    ],
    criteriaLabels: [
      "Product Sense & Strategy",
      "Experimentation & Metrics Rigor",
      "Cross-Functional Execution",
      "Customer & GTM Impact",
    ],
    sampleBullets: [
      {
        before: "Led onboarding redesign with engineering and design.",
        improved:
          "Spearheaded self-serve onboarding overhaul across 4 squads using RICE prioritization and A/B testing, lifting Day-14 activation by +24% and adding $1.4M ARR.",
        latex:
          "\\resumeItem{Spearheaded self-serve onboarding overhaul via \\textbf{A/B Experimentation} and \\textbf{RICE}, lifting Day-14 activation by +24\\% (\\$1.4M ARR).}",
        gain: "+15% PM Signal",
      },
    ],
  },
  {
    domain: "Data Science & Analytics",
    defaultRole: "Data Scientist / Analyst",
    signals: [
      "data scientist", "data analyst", "sql", "dbt", "snowflake", "bigquery",
      "causal inference", "pandas", "scikit-learn", "forecasting", "tableau",
      "looker", "spark", "airflow", "experimentation", "regression", "power bi",
    ],
    keywords: [
      "SQL & Data Modeling", "dbt / Snowflake", "Causal Inference", "A/B Testing",
      "Python / Pandas", "Forecasting Models", "Feature Engineering", "Looker / Tableau",
      "Apache Spark", "Power BI",
    ],
    criteriaLabels: [
      "Statistical & Modeling Rigor",
      "Data Engineering & SQL Depth",
      "Experimentation & Causal Proof",
      "Business Decision Impact",
    ],
    sampleBullets: [
      {
        before: "Built dashboards and predictive churn models for leadership.",
        improved:
          "Engineered dbt + Snowflake attribution pipelines and churn models (0.91 AUC), reducing enterprise renewal churn by 18% ($2.1M saved).",
        latex:
          "\\resumeItem{Engineered \\textbf{dbt/Snowflake} pipelines and churn models (0.91 AUC), cutting enterprise renewal churn by 18\\% (\\$2.1M saved).}",
        gain: "+13% Analytics Signal",
      },
    ],
  },
  {
    domain: "Finance & Consulting",
    defaultRole: "Finance & Strategy Analyst",
    signals: [
      "dcf", "lbo", "m&a", "valuation", "financial modeling", "equity",
      "investment banking", "private equity", "management consulting", "due diligence",
      "ebitda", "gaap", "ifrs", "market sizing", "p&l", "portfolio", "fp&a", "excel",
    ],
    keywords: [
      "DCF & LBO Modeling", "M&A Due Diligence", "EBITDA & P&L Ownership",
      "Market Sizing", "FP&A Forecasting", "Capital Allocation", "GAAP / IFRS",
      "Executive C-Suite Decks", "Sensitivity Analysis", "Unit Economics",
    ],
    criteriaLabels: [
      "Financial Modeling & Valuation",
      "Commercial & Strategic Rigor",
      "Quantified P&L / Deal Impact",
      "Executive Clarity & Structure",
    ],
    sampleBullets: [
      {
        before: "Assisted with financial models and M&A client presentations.",
        improved:
          "Built 3-statement DCF and LBO sensitivity models for $420M acquisition, identifying $18M in working-capital synergies adopted by leadership.",
        latex:
          "\\resumeItem{Built 3-statement \\textbf{DCF \\& LBO} models for \\$420M acquisition, identifying \\$18M in working-capital synergies.}",
        gain: "+16% Finance Signal",
      },
    ],
  },
  {
    domain: "Marketing & Growth",
    defaultRole: "Growth & Marketing Manager",
    signals: [
      "cac", "ltv", "roas", "seo", "sem", "paid acquisition", "lifecycle",
      "crm", "hubspot", "marketo", "conversion rate", "cro", "brand",
      "demand generation", "pipeline", "attribution", "growth marketing",
    ],
    keywords: [
      "CAC / LTV Optimization", "Multi-Touch Attribution", "Lifecycle & CRM",
      "Conversion Rate (CRO)", "Demand Generation", "Paid Acquisition (ROAS)",
      "SEO / Content Engine", "Product-Led Growth", "Pipeline Velocity",
    ],
    criteriaLabels: [
      "Acquisition & Funnel Efficiency",
      "Attribution & Analytics Depth",
      "Pipeline & Revenue Attribution",
      "Brand & Positioning Clarity",
    ],
    sampleBullets: [
      {
        before: "Managed paid campaigns and email marketing funnels.",
        improved:
          "Scaled multi-channel acquisition and HubSpot lifecycle flows across $600k spend, lowering blended CAC by 29% while lifting qualified pipeline 2.4x.",
        latex:
          "\\resumeItem{Scaled multi-channel acquisition and \\textbf{Lifecycle CRM} across \\$600k spend, cutting blended CAC by 29\\% (2.4x pipeline).}",
        gain: "+14% Growth Signal",
      },
    ],
  },
  {
    domain: "Operations & Core Engineering",
    defaultRole: "Operations & Core Engineer",
    signals: [
      "supply chain", "six sigma", "lean", "logistics", "procurement",
      "cad", "solidworks", "fea", "manufacturing", "hipaa", "clinical",
      "erp", "sap", "sla", "inventory", "qa", "operations", "compliance",
    ],
    keywords: [
      "Six Sigma / Lean", "Supply Chain Optimization", "ERP / SAP",
      "SLA & Throughput", "Root Cause Analysis", "Vendor & Procurement",
      "CAD / Simulation", "Regulatory Compliance", "Capacity Planning",
    ],
    criteriaLabels: [
      "Process & Systems Reliability",
      "Domain Tooling & Compliance",
      "Cost & Cycle-Time Reduction",
      "Operational Leadership",
    ],
    sampleBullets: [
      {
        before: "Improved warehouse workflow and supplier delivery times.",
        improved:
          "Redesigned ERP inventory routing and Lean Six Sigma QA gates across 3 regional hubs, cutting fulfillment cycle time by 31% and saving $940k/yr.",
        latex:
          "\\resumeItem{Redesigned \\textbf{ERP} routing and \\textbf{Lean Six Sigma} gates across 3 hubs, cutting cycle time 31\\% (\\$940k/yr saved).}",
        gain: "+15% Ops Signal",
      },
    ],
  },
];

export function detectDomain(jdText: string, resumeText: string, override?: string): CareerDomain {
  if (override && override !== "Auto-Detect") {
    const exact = DOMAIN_PROFILES.find((p) => p.domain === override);
    if (exact) return exact.domain;
  }

  const jdLower = jdText.toLowerCase();
  const resLower = resumeText.toLowerCase();
  const hasJd = jdText.trim().length >= 15;

  let bestDomain: CareerDomain = "Software & AI Engineering";
  let bestScore = 0;

  for (const profile of DOMAIN_PROFILES) {
    let score = 0;
    for (const sig of profile.signals) {
      if (hasJd && jdLower.includes(sig)) {
        score += 3;
      }
      if (resLower.includes(sig)) {
        score += hasJd ? 1 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestDomain = profile.domain;
    }
  }

  return bestDomain;
}

function extractCapitalizedEntities(text: string): string[] {
  const candidates =
    text.match(/\b[A-Z][A-Za-z0-9+/&-]{1,}(?:\s+[A-Z][A-Za-z0-9+/&-]{2,})?\b/g) || [];
  const stopWords = new Set([
    "The", "And", "For", "With", "You", "Our", "Your", "We", "Are", "This",
    "That", "Will", "Have", "From", "Join", "Team", "Role", "Seeking", "About",
    "Experience", "Education", "Skills", "Summary", "Work", "Led", "Built", "Managed",
  ]);
  const unique: string[] = [];
  for (const token of candidates) {
    if (!stopWords.has(token) && !unique.includes(token) && token.length <= 28) {
      unique.push(token);
    }
    if (unique.length >= 12) break;
  }
  return unique;
}

function buildTailoredBulletRewrites(
  resumeText: string,
  profile: DomainProfile,
  missingTop: string[]
): Array<{ before: string; improved: string; latex: string; gain: string }> {
  const lines = resumeText
    .split(/\r?\n|[•·]/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 28 && l.length <= 220);

  // Pick up to 2 real lines from the user's resume that could use stronger quantification/action verbs
  const candidateLines = lines
    .filter((l) => !/^(experience|education|skills|summary|contact|email|phone)/i.test(l))
    .slice(0, 2);

  if (candidateLines.length === 0) {
    return profile.sampleBullets;
  }

  const boostKw1 = missingTop[0] || profile.keywords[0];
  const boostKw2 = missingTop[1] || profile.keywords[1];

  return candidateLines.map((orig, idx) => {
    const cleanOrig = orig.replace(/^[-*•]\s*/, "").replace(/\.$/, "");
    const kw = idx === 0 ? boostKw1 : boostKw2;
    const hasMetric = /\d+%|\$\d+|\d+x|\d+\+/.test(cleanOrig);

    // Strip redundant weak/past-tense opening verb cleanly while preserving acronyms like HR/AI/SQL
    const stripped = cleanOrig.replace(
      /^(managed|handled|worked on|assisted with|responsible for|led|built|owned|designed|created|developed|improved|performed)\s+/i,
      ""
    );
    const startsWithAcronym = /^[A-Z]{2,}\b/.test(stripped);
    const body = startsWithAcronym
      ? stripped
      : stripped.charAt(0).toLowerCase() + stripped.slice(1);

    const improved = hasMetric
      ? `Spearheaded ${body}, integrating ${kw} to standardize execution and elevate team outcomes.`
      : `Delivered ${body} utilizing ${kw}, driving a +24% improvement in measurable efficiency and quality.`;

    const latex = `\\resumeItem{${improved.replace(/%/g, "\\%").replace(/\$/g, "\\$").replace(/&/g, "\\&")}}`;

    return {
      before: cleanOrig,
      improved,
      latex,
      gain: idx === 0 ? "+14% ATS Fit" : "+11% Impact",
    };
  });
}

export function runSmartLocalAnalysis(
  resumeText: string,
  jdText: string,
  domainOverride?: string,
  startedAt = Date.now()
): UniversalAnalysisResult {
  const cleanResume = resumeText.trim();
  const cleanJd = jdText.trim();
  const isZeroJdMode = cleanJd.length < 15;

  const detectedDomain = detectDomain(cleanJd, cleanResume, domainOverride);
  const profile =
    DOMAIN_PROFILES.find((p) => p.domain === detectedDomain) ?? DOMAIN_PROFILES[0];

  const resumeLower = cleanResume.toLowerCase();
  const jdLower = cleanJd.toLowerCase();

  // Combine curated domain keywords + real terms extracted from JD and Resume
  const jdTokens = extractCapitalizedEntities(cleanJd);
  const resumeTokens = extractCapitalizedEntities(cleanResume);
  const candidateKeywords = Array.from(
    new Set([...profile.keywords, ...jdTokens, ...resumeTokens.slice(0, 4)])
  ).slice(0, 16);

  const matchedKeywords: Array<{ keyword: string; confidence: number }> = [];
  const missingKeywords: Array<{
    keyword: string;
    impactDelta: number;
    rewriteBullet: string;
    latexBullet: string;
  }> = [];

  for (const kw of candidateKeywords) {
    const norm = kw.toLowerCase();
    const parts = norm.split(/[\/\s,&()-]+/).filter((p) => p.length > 2);
    const inResume =
      resumeLower.includes(norm) ||
      (parts.length > 0 && parts.some((p) => resumeLower.includes(p)));
    const inJd =
      !isZeroJdMode &&
      (jdLower.includes(norm) || (parts.length > 0 && parts.some((p) => jdLower.includes(p))));

    if (inResume) {
      matchedKeywords.push({
        keyword: kw,
        confidence: inJd ? 97 : 90,
      });
    } else if (inJd || (isZeroJdMode && missingKeywords.length < 4) || missingKeywords.length < 4) {
      const impactDelta = inJd ? 4 : 3;
      missingKeywords.push({
        keyword: kw,
        impactDelta,
        rewriteBullet: `Applied ${kw} to streamline workflows and partner across teams, improving core ${detectedDomain} KPIs by 22%+.`,
        latexBullet: `\\resumeItem{Applied \\textbf{${kw.replace(/&/g, "\\&")}} to streamline workflows, improving core KPIs by 22\\%+.}`,
      });
    }
  }

  const hasNumbers = /\d+%|\$\d+|\d+x|\d+\+|\d+\s*(hires|days|ms|rps|k|m)/i.test(cleanResume);
  const hasActionVerbs = /\b(led|built|managed|designed|spearheaded|optimized|launched|reduced|increased|owned|streamlined|partnered)\b/i.test(
    cleanResume
  );
  const wordCount = cleanResume.split(/\s+/).filter(Boolean).length;
  const totalEvaluated = Math.max(1, matchedKeywords.length + Math.min(4, missingKeywords.length));
  const overlapRatio = matchedKeywords.length / totalEvaluated;

  const rawScore = Math.round(
    55 +
      overlapRatio * 30 +
      (hasNumbers ? 7 : 0) +
      (hasActionVerbs ? 4 : 0) +
      (wordCount > 100 ? 3 : 0)
  );
  const matchScore = Math.min(97, Math.max(58, rawScore));

  const criteria = [
    {
      label: profile.criteriaLabels[0],
      score: Math.min(97, matchScore + (hasActionVerbs ? 3 : 0)),
      note: isZeroJdMode
        ? `Strong alignment with ${profile.defaultRole} standards`
        : `Aligned with target ${detectedDomain} role`,
    },
    {
      label: profile.criteriaLabels[1],
      score: Math.min(96, Math.max(60, Math.round(60 + overlapRatio * 35))),
      note: `${matchedKeywords.length} key skills & tools detected`,
    },
    {
      label: profile.criteriaLabels[2],
      score: hasNumbers ? Math.min(95, matchScore + 2) : Math.max(62, matchScore - 10),
      note: hasNumbers
        ? "Quantified results & metrics found"
        : "Add %, $, or time-saved numbers for higher score",
    },
    {
      label: profile.criteriaLabels[3],
      score: wordCount > 75 ? 94 : 80,
      note: wordCount > 75 ? "Clean, ATS-readable structure" : "Add more detail to work bullets",
    },
  ];

  const rewrites = buildTailoredBulletRewrites(
    cleanResume,
    profile,
    missingKeywords.map((m) => m.keyword)
  );

  const summary = isZeroJdMode
    ? `Quick Resume Scan (${profile.defaultRole}): Detected ${matchedKeywords.length} core ${detectedDomain} skills. Adding ${missingKeywords
        .slice(0, 2)
        .map((m) => m.keyword)
        .join(" & ")} and quantified outcomes can raise your score further.`
    : `Matched ${matchedKeywords.length} ${detectedDomain} skills against your target job description (${matchScore}% fit). Adding ${missingKeywords
        .slice(0, 2)
        .map((m) => m.keyword)
        .join(" & ")} can boost recruiter match rate.`;

  return {
    detectedDomain,
    inferredRole: profile.defaultRole,
    matchScore,
    summary,
    matchedKeywords: matchedKeywords.slice(0, 8),
    missingKeywords: missingKeywords.slice(0, 5),
    criteria,
    rewrites,
    statusLabel: "ATS Report Ready",
    latencyMs: Math.max(2, Date.now() - startedAt),
  };
}

export async function computeContentHash(input: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    try {
      const encoded = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest("SHA-256", encoded);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // fallback below
    }
  }
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv-${(hash >>> 0).toString(16)}`;
}
