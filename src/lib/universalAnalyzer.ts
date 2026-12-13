export type CareerDomain =
  | "Software & AI Engineering"
  | "Product Management"
  | "Data Science & Analytics"
  | "Finance & Consulting"
  | "Marketing & Growth"
  | "Operations & Core Engineering";

export const DOMAIN_OPTIONS: Array<"Auto-Detect" | CareerDomain> = [
  "Auto-Detect",
  "Software & AI Engineering",
  "Product Management",
  "Data Science & Analytics",
  "Finance & Consulting",
  "Marketing & Growth",
  "Operations & Core Engineering",
];

export interface UniversalAnalysisResult {
  detectedDomain: CareerDomain;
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
  source: "gemini-2.5-flash" | "heuristic-fast";
  latencyMs: number;
}

interface DomainProfile {
  domain: CareerDomain;
  signals: string[];
  keywords: string[];
  criteriaLabels: [string, string, string, string];
  sampleBullets: Array<{ before: string; improved: string; latex: string; gain: string }>;
}

const DOMAIN_PROFILES: DomainProfile[] = [
  {
    domain: "Software & AI Engineering",
    signals: [
      "pytorch", "cuda", "distributed systems", "kubernetes", "system design",
      "react", "typescript", "python", "golang", "rust", "llm", "agentic",
      "vllm", "kafka", "grpc", "microservice", "backend", "frontend", "sde", "software engineer",
    ],
    keywords: [
      "PyTorch", "Distributed Systems", "CUDA", "Agentic Workflows", "System Design",
      "TypeScript", "Kubernetes", "gRPC", "Speculative Decoding", "Deterministic Evals",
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
        before: "Improved LLM inference speed and lowered memory usage.",
        improved:
          "Optimized PagedAttention KV-cache eviction and continuous batching in PyTorch/CUDA, lifting GPU utilization from 54% to 89% and cutting P99 TTFT by 43%.",
        latex:
          "\\resumeItem{Optimized \\textbf{PagedAttention} KV-cache eviction in \\textbf{PyTorch/CUDA}, lifting GPU utilization to 89\\% and cutting P99 TTFT by 43\\%.}",
        gain: "+14% ATS Signal",
      },
      {
        before: "Built an AI agent workflow for automated code checks.",
        improved:
          "Architected sandboxed Agentic Workflows with deterministic trajectory eval harnesses across 1,200+ tasks, raising pass@1 from 64% to 84.2%.",
        latex:
          "\\resumeItem{Architected sandboxed \\textbf{Agentic Workflows} with \\textbf{Deterministic Evals} across 1,200+ tasks (84.2\\% pass@1).}",
        gain: "+11% Impact",
      },
    ],
  },
  {
    domain: "Product Management",
    signals: [
      "product manager", "prd", "roadmap", "a/b test", "north star", "retention",
      "funnel", "user research", "go-to-market", "gtm", "okrs", "stakeholder",
      "prioritization", "rice", "activation", "churn", "monetization",
    ],
    keywords: [
      "Product Roadmap", "PRD & Specs", "A/B Experimentation", "North Star Metrics",
      "Activation & Retention", "Go-To-Market (GTM)", "Cross-Functional Leadership",
      "Pricing & Packaging", "SQL Funnel Telemetry", "AI Product Strategy",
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
          "Spearheaded self-serve AI onboarding overhaul across 4 squads using RICE prioritization and A/B testing, lifting Day-14 activation by +24% and adding $1.4M ARR.",
        latex:
          "\\resumeItem{Spearheaded self-serve onboarding overhaul via \\textbf{A/B Experimentation} and \\textbf{RICE}, lifting Day-14 activation by +24\\% (\\$1.4M ARR).}",
        gain: "+15% PM Signal",
      },
    ],
  },
  {
    domain: "Data Science & Analytics",
    signals: [
      "data scientist", "data analyst", "sql", "dbt", "snowflake", "bigquery",
      "causal inference", "pandas", "scikit-learn", "forecasting", "tableau",
      "looker", "spark", "airflow", "experimentation", "regression", "analytics",
    ],
    keywords: [
      "SQL & Data Modeling", "dbt / Snowflake", "Causal Inference", "A/B Testing",
      "Python / Pandas", "Forecasting Models", "Feature Engineering", "Looker / Tableau",
      "Apache Spark", "Metric Governance",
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
          "Engineered dbt + Snowflake attribution pipelines and gradient-boosted churn models (0.91 AUC), reducing enterprise renewal churn by 18% ($2.1M saved).",
        latex:
          "\\resumeItem{Engineered \\textbf{dbt/Snowflake} pipelines and churn models (0.91 AUC), cutting enterprise renewal churn by 18\\% (\\$2.1M saved).}",
        gain: "+13% Analytics Signal",
      },
    ],
  },
  {
    domain: "Finance & Consulting",
    signals: [
      "dcf", "lbo", "m&a", "valuation", "financial modeling", "equity",
      "investment banking", "private equity", "management consulting", "due diligence",
      "ebitda", "gaap", "ifrs", "market sizing", "p&l", "portfolio", "fp&a",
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
          "Built 3-statement DCF and LBO sensitivity models for $420M SaaS acquisition, identifying $18M in working-capital synergies adopted in IC memo.",
        latex:
          "\\resumeItem{Built 3-statement \\textbf{DCF \\& LBO} models for \\$420M SaaS acquisition, identifying \\$18M in working-capital synergies.}",
        gain: "+16% Finance Signal",
      },
    ],
  },
  {
    domain: "Marketing & Growth",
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
          "Scaled multi-channel PLG acquisition and HubSpot lifecycle flows across $600k spend, lowering blended CAC by 29% while lifting qualified pipeline 2.4x.",
        latex:
          "\\resumeItem{Scaled multi-channel acquisition and \\textbf{Lifecycle CRM} across \\$600k spend, cutting blended CAC by 29\\% (2.4x pipeline).}",
        gain: "+14% Growth Signal",
      },
    ],
  },
  {
    domain: "Operations & Core Engineering",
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

  const combined = `${jdText} ${jdText} ${resumeText}`.toLowerCase();
  let bestDomain: CareerDomain = "Software & AI Engineering";
  let bestScore = -1;

  for (const profile of DOMAIN_PROFILES) {
    let score = 0;
    for (const sig of profile.signals) {
      if (combined.includes(sig)) {
        score += jdText.toLowerCase().includes(sig) ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestDomain = profile.domain;
    }
  }

  return bestDomain;
}

function extractAdditionalJdTokens(jdText: string): string[] {
  const candidates = jdText.match(/\b[A-Z][A-Za-z0-9+/&-]{2,}(?:\s+[A-Z][A-Za-z0-9+/&-]{2,})?\b/g) || [];
  const stopWords = new Set([
    "The", "And", "For", "With", "You", "Our", "Your", "We", "Are", "This",
    "That", "Will", "Have", "From", "Join", "Team", "Role", "Seeking", "About",
  ]);
  const unique: string[] = [];
  for (const token of candidates) {
    if (!stopWords.has(token) && !unique.includes(token) && token.length <= 28) {
      unique.push(token);
    }
    if (unique.length >= 10) break;
  }
  return unique;
}

export function runHeuristicAnalysis(
  resumeText: string,
  jdText: string,
  domainOverride?: string,
  startedAt = Date.now()
): UniversalAnalysisResult {
  const detectedDomain = detectDomain(jdText, resumeText, domainOverride);
  const profile =
    DOMAIN_PROFILES.find((p) => p.domain === detectedDomain) ?? DOMAIN_PROFILES[0];

  const resumeLower = resumeText.toLowerCase();
  const jdLower = jdText.toLowerCase();

  // Combine domain keywords + capitalized terms extracted directly from the user's JD
  const dynamicTokens = extractAdditionalJdTokens(jdText);
  const candidateKeywords = Array.from(new Set([...profile.keywords, ...dynamicTokens])).slice(0, 14);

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
      jdLower.includes(norm) ||
      (parts.length > 0 && parts.some((p) => jdLower.includes(p)));

    if (inResume) {
      matchedKeywords.push({
        keyword: kw,
        confidence: inJd ? 96 : 87,
      });
    } else if (inJd || missingKeywords.length < 4) {
      const impactDelta = inJd ? 4 : 2;
      missingKeywords.push({
        keyword: kw,
        impactDelta,
        rewriteBullet: `Delivered measurable impact leveraging ${kw} across cross-functional initiatives, improving key target KPIs by 22%+.`,
        latexBullet: `\\resumeItem{Applied \\textbf{${kw}} across core deliverables, improving target efficiency and stakeholder KPIs by 22\\%+.}`,
      });
    }
  }

  const hasNumbers = /\d+%|\$\d+|\d+x|\d+\s*(ms|rps|k|m)/i.test(resumeText);
  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;
  const totalEvaluated = Math.max(1, matchedKeywords.length + Math.min(4, missingKeywords.length));
  const overlapRatio = matchedKeywords.length / totalEvaluated;

  const rawScore = Math.round(
    56 + overlapRatio * 33 + (hasNumbers ? 7 : 0) + (wordCount > 120 ? 3 : 0)
  );
  const matchScore = Math.min(97, Math.max(52, rawScore));

  const criteria = [
    {
      label: profile.criteriaLabels[0],
      score: Math.min(97, matchScore + 2),
      note: `Aligned with ${detectedDomain} core standards`,
    },
    {
      label: profile.criteriaLabels[1],
      score: Math.min(96, Math.max(58, Math.round(58 + overlapRatio * 36))),
      note: `${matchedKeywords.length} domain signals matched`,
    },
    {
      label: profile.criteriaLabels[2],
      score: hasNumbers ? Math.min(95, matchScore + 1) : Math.max(60, matchScore - 11),
      note: hasNumbers ? "Quantified metrics detected" : "Add %, $, or latency metrics",
    },
    {
      label: profile.criteriaLabels[3],
      score: wordCount > 80 ? 94 : 78,
      note: wordCount > 80 ? "Clean ATS parsing density" : "Expand bullet depth",
    },
  ];

  return {
    detectedDomain,
    matchScore,
    summary: `Detected ${detectedDomain} profile with ${matchScore}% alignment against the target Job Description. ${matchedKeywords.length} core domain signals matched; closing the top ${Math.min(3, missingKeywords.length)} gaps can lift recruiter pass-through significantly.`,
    matchedKeywords: matchedKeywords.slice(0, 8),
    missingKeywords: missingKeywords.slice(0, 5),
    criteria,
    rewrites: profile.sampleBullets,
    source: "heuristic-fast",
    latencyMs: Math.max(1, Date.now() - startedAt),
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
