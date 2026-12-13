export interface ResumePreset {
  id: string;
  label: string;
  targetRole: string;
  company: string;
  candidateName: string;
  headline: string;
  matchScore: number;
  skills: Array<{
    name: string;
    category: "Core Systems" | "AI Stack" | "Infra & Scale" | "Evals";
    confidence: number;
    matched: boolean;
  }>;
  missingKeywords: Array<{
    keyword: string;
    impactDelta: number;
    latexInjection: string;
  }>;
  resumeLines: Array<{
    section: string;
    text: string;
    highlightedSkills: string[];
  }>;
  jdTitle: string;
  jdSummary: string;
  latexRewrites: Array<{
    before: string;
    latex: string;
    gain: string;
  }>;
  criteria: Array<{
    label: string;
    score: number;
    note: string;
  }>;
}

export const RESUME_PRESETS: ResumePreset[] = [
  {
    id: "ai-infra",
    label: "AI Infra SDE (New Grad)",
    targetRole: "Member of Technical Staff — Inference & Systems",
    company: "Anthropic / OpenAI Tier",
    candidateName: "Aarav Sharma · B.Tech CS '26",
    headline: "Distributed ML Systems · CUDA Kernels · High-Throughput Inference",
    matchScore: 94,
    skills: [
      { name: "PyTorch", category: "AI Stack", confidence: 98, matched: true },
      { name: "CUDA", category: "Core Systems", confidence: 91, matched: true },
      { name: "Distributed Systems", category: "Core Systems", confidence: 95, matched: true },
      { name: "Agentic Workflows", category: "AI Stack", confidence: 93, matched: true },
      { name: "System Design", category: "Infra & Scale", confidence: 90, matched: true },
      { name: "vLLM / PagedAttention", category: "Infra & Scale", confidence: 88, matched: true },
    ],
    missingKeywords: [
      {
        keyword: "Speculative Decoding",
        impactDelta: 3,
        latexInjection:
          "\\resumeItem{Implemented draft-model \\textbf{Speculative Decoding} in PyTorch/CUDA, cutting P95 token latency by 38\\% at batch size 32.}",
      },
      {
        keyword: "NCCL AllReduce Profiling",
        impactDelta: 2,
        latexInjection:
          "\\resumeItem{Profiled multi-GPU \\textbf{NCCL AllReduce} collectives with Nsight Systems, eliminating 14ms tail stalls across 8x H100 nodes.}",
      },
      {
        keyword: "Deterministic Eval Harness",
        impactDelta: 2,
        latexInjection:
          "\\resumeItem{Built a \\textbf{Deterministic Eval Harness} scoring 1,400+ agent trajectories per commit with zero-regression CI gates.}",
      },
    ],
    resumeLines: [
      {
        section: "EXPERIENCE · ML SYSTEMS INTERN",
        text: "Architected an async KV-cache router using PyTorch and custom CUDA kernels, sustaining 4,200 tok/s at 19ms TTFT under burst load.",
        highlightedSkills: ["PyTorch", "CUDA"],
      },
      {
        section: "SYSTEMS ARCHITECTURE · DISTRIBUTED RUNTIME",
        text: "Engineered Raft-backed Distributed Systems state replication in Go & gRPC with sub-8ms failover across 3 availability zones.",
        highlightedSkills: ["Distributed Systems"],
      },
      {
        section: "PROJECT · MULTI-AGENT CODE VERIFIER",
        text: "Designed deterministic Agentic Workflows with sandboxed tool-execution DAGs and System Design backpressure queues.",
        highlightedSkills: ["Agentic Workflows", "System Design"],
      },
      {
        section: "RESEARCH · LOW-BIT QUANTIZATION",
        text: "Benchmarked FP8 weight-activation kernels in vLLM / PagedAttention, reducing VRAM footprint by 41% with <0.3% MMLU drift.",
        highlightedSkills: ["vLLM / PagedAttention"],
      },
    ],
    jdTitle: "Early Career AI Infrastructure Engineer (2026–2030 Track)",
    jdSummary:
      "Seeking 2026–2027 CS graduates building low-latency LLM serving engines, custom CUDA/Triton kernels, distributed KV-cache orchestration, speculative decoding, NCCL multi-node scaling, and deterministic agentic evaluation pipelines.",
    latexRewrites: [
      {
        before: "Worked on LLM serving speed improvements and GPU memory optimization.",
        latex:
          "\\resumeItem{Optimized continuous batching \\& \\textbf{PagedAttention} KV-cache eviction in \\textbf{PyTorch/CUDA}, lifting GPU utilization from 54\\% to 89\\% and cutting P99 TTFT by 43\\%.}",
        gain: "+14% ATS Signal",
      },
      {
        before: "Built an AI agent pipeline for automated code review tasks.",
        latex:
          "\\resumeItem{Architected fault-tolerant \\textbf{Agentic Workflows} with typed tool-call sandboxes and \\textbf{Deterministic Eval} harnesses across 1,200+ SWE-bench tasks (84.2\\% pass@1).}",
        gain: "+11% Recruiter Impact",
      },
    ],
    criteria: [
      { label: "Distributed & Inference Depth", score: 95, note: "Strong P99 & KV-cache metrics" },
      { label: "AI-Native Stack Coverage", score: 94, note: "PyTorch, CUDA, Agentic DAGs" },
      { label: "Quantified Scale Proof", score: 92, note: "4,200 tok/s & 41% VRAM proof" },
      { label: "ATS Structural Parsing", score: 97, note: "Single-column LaTeX clean AST" },
    ],
  },
  {
    id: "distributed-sde",
    label: "Distributed SDE (FAANG L3/E3)",
    targetRole: "Software Engineer — Core Cloud & Real-Time Data",
    company: "Google / Meta Tier",
    candidateName: "Meera Nair · B.Tech IT '26",
    headline: "High-Concurrency Backend · Event Streaming · Multi-Region Reliability",
    matchScore: 89,
    skills: [
      { name: "Distributed Systems", category: "Core Systems", confidence: 94, matched: true },
      { name: "System Design", category: "Infra & Scale", confidence: 92, matched: true },
      { name: "Rust / Go", category: "Core Systems", confidence: 89, matched: true },
      { name: "Kafka / Consensus", category: "Infra & Scale", confidence: 86, matched: true },
      { name: "PyTorch", category: "AI Stack", confidence: 74, matched: true },
    ],
    missingKeywords: [
      {
        keyword: "eBPF Telemetry",
        impactDelta: 4,
        latexInjection:
          "\\resumeItem{Deployed \\textbf{eBPF Telemetry} probes across Kubernetes nodes, isolating TCP retransmission spikes in <200ms.}",
      },
      {
        keyword: "Idempotent Saga Pattern",
        impactDelta: 3,
        latexInjection:
          "\\resumeItem{Designed an \\textbf{Idempotent Saga Pattern} over Kafka with outbox guarantees, processing 18k tx/sec with zero double-writes.}",
      },
    ],
    resumeLines: [
      {
        section: "INTERNSHIP · CORE PAYMENTS INFRA",
        text: "Rebuilt rate-limiting gateway in Rust / Go using token-bucket sharding, handling 65,000 RPS at 3.2ms P99 latency.",
        highlightedSkills: ["Rust / Go"],
      },
      {
        section: "SYSTEMS · STREAMING LEDGER",
        text: "Implemented Kafka / Consensus consumer groups with Distributed Systems exactly-once checkpointing and zero data loss.",
        highlightedSkills: ["Kafka / Consensus", "Distributed Systems"],
      },
      {
        section: "CAPSTONE · EDGE OBSERVABILITY",
        text: "Applied System Design circuit-breakers and adaptive load-shedding across 12 microservices.",
        highlightedSkills: ["System Design"],
      },
    ],
    jdTitle: "Software Development Engineer I — Distributed Cloud (2026 Cohort)",
    jdSummary:
      "Hiring new-grad SDEs to design resilient, multi-region distributed services in Go/Rust/C++, high-throughput streaming pipelines, eBPF observability, idempotent ledger protocols, and AI-assisted incident triage.",
    latexRewrites: [
      {
        before: "Created microservices in Go and improved API response times.",
        latex:
          "\\resumeItem{Decomposed monolithic checkout into sharded \\textbf{Go/gRPC} services with adaptive load-shedding, slashing P99 latency from 142ms to 11ms at 45k RPS.}",
        gain: "+16% ATS Signal",
      },
    ],
    criteria: [
      { label: "Distributed & Inference Depth", score: 91, note: "Strong consensus & RPS numbers" },
      { label: "AI-Native Stack Coverage", score: 78, note: "Add AI-assisted triage/evals" },
      { label: "Quantified Scale Proof", score: 93, note: "65k RPS & 3.2ms P99" },
      { label: "ATS Structural Parsing", score: 94, note: "Clean hierarchy & strong verbs" },
    ],
  },
  {
    id: "agentic-ai",
    label: "Agentic AI Engineer (2027+)",
    targetRole: "Applied AI & Autonomous Agent Engineer",
    company: "Frontier AI Product Lab",
    candidateName: "Rohan Verma · Dual Degree CS '26",
    headline: "Multi-Agent Orchestration · Context Engineering · Automated Evals",
    matchScore: 91,
    skills: [
      { name: "Agentic Workflows", category: "AI Stack", confidence: 96, matched: true },
      { name: "PyTorch", category: "AI Stack", confidence: 88, matched: true },
      { name: "System Design", category: "Infra & Scale", confidence: 87, matched: true },
      { name: "Distributed Systems", category: "Core Systems", confidence: 84, matched: true },
      { name: "RLVR / Post-Training", category: "Evals", confidence: 85, matched: true },
    ],
    missingKeywords: [
      {
        keyword: "MCP Tool Sandboxing",
        impactDelta: 4,
        latexInjection:
          "\\resumeItem{Built isolated \\textbf{MCP Tool Sandboxing} with microVM snapshots, cutting agent execution cold-starts to 95ms.}",
      },
      {
        keyword: "CUDA Kernel Fusion",
        impactDelta: 3,
        latexInjection:
          "\\resumeItem{Profiled reward-model scoring with \\textbf{CUDA Kernel Fusion}, doubling RLVR rollout throughput.}",
      },
    ],
    resumeLines: [
      {
        section: "AI LAB FELLOW · AUTONOMOUS CODING AGENTS",
        text: "Orchestrated stateful Agentic Workflows with verifier loops and memory compaction across 128k-token trajectories.",
        highlightedSkills: ["Agentic Workflows"],
      },
      {
        section: "RESEARCH · POST-TRAINING VERIFIERS",
        text: "Trained outcome reward verifiers in PyTorch using RLVR / Post-Training curricula, boosting pass@1 by +11.4%.",
        highlightedSkills: ["PyTorch", "RLVR / Post-Training"],
      },
      {
        section: "INFRA · SANDBOX RUNTIME",
        text: "Built Distributed Systems worker pools and System Design rate-limiters executing 10k concurrent browser/terminal tools.",
        highlightedSkills: ["Distributed Systems", "System Design"],
      },
    ],
    jdTitle: "Applied AI Engineer — Agentic Systems & Evals (2026–2030)",
    jdSummary:
      "Join our core agent runtime team building verifiable multi-step tool-use systems, MCP tool sandboxing, RLVR post-training loops, long-horizon context management, and automated trajectory benchmarks.",
    latexRewrites: [
      {
        before: "Made an LLM chatbot that calls APIs and uses RAG.",
        latex:
          "\\resumeItem{Engineered a deterministic \\textbf{Agentic Workflow} runtime with sandboxed tool verification and \\textbf{RLVR} preference tuning, raising task completion from 61\\% to 88\\%.}",
        gain: "+19% ATS Signal",
      },
    ],
    criteria: [
      { label: "Distributed & Inference Depth", score: 86, note: "Solid worker pool scale" },
      { label: "AI-Native Stack Coverage", score: 96, note: "Frontier agent & RLVR stack" },
      { label: "Quantified Scale Proof", score: 90, note: "+11.4% pass@1 lift verified" },
      { label: "ATS Structural Parsing", score: 93, note: "High keyword density" },
    ],
  },
  {
    id: "pm-saas",
    label: "Product Manager (AI SaaS)",
    targetRole: "Associate Product Manager — Growth & AI Workflows",
    company: "Tier-1 SaaS / PLG",
    candidateName: "Ananya Kapoor · MBA / B.Tech '26",
    headline: "Product Strategy · A/B Experimentation · PLG Activation & Retention",
    matchScore: 90,
    skills: [
      { name: "Product Roadmap", category: "Infra & Scale", confidence: 94, matched: true },
      { name: "A/B Experimentation", category: "Evals", confidence: 92, matched: true },
      { name: "North Star Metrics", category: "Evals", confidence: 89, matched: true },
      { name: "Go-To-Market (GTM)", category: "AI Stack", confidence: 87, matched: true },
      { name: "SQL Funnel Telemetry", category: "Core Systems", confidence: 85, matched: true },
    ],
    missingKeywords: [
      {
        keyword: "Pricing & Packaging",
        impactDelta: 4,
        latexInjection:
          "\\resumeItem{Redesigned usage-based \\textbf{Pricing \\& Packaging} tiers across 12k accounts, expanding net dollar retention by +11\\%.}",
      },
      {
        keyword: "PRD & Specs",
        impactDelta: 3,
        latexInjection:
          "\\resumeItem{Authored technical \\textbf{PRD \\& Specs} for AI copilot onboarding, cutting engineering discovery cycles by 35\\%.}",
      },
    ],
    resumeLines: [
      {
        section: "EXPERIENCE · PRODUCT INTERN, FINTECH PLG",
        text: "Owned Product Roadmap and A/B Experimentation across onboarding funnel, lifting Day-14 retention by +19% and driving $1.2M incremental ARR.",
        highlightedSkills: ["Product Roadmap", "A/B Experimentation"],
      },
      {
        section: "GROWTH · ACTIVATION TELEMETRY",
        text: "Built SQL Funnel Telemetry cohorts tracking North Star Metrics and Go-To-Market (GTM) launch readiness across 3 product squads.",
        highlightedSkills: ["SQL Funnel Telemetry", "North Star Metrics", "Go-To-Market (GTM)"],
      },
    ],
    jdTitle: "Product Manager — AI Productivity & Growth",
    jdSummary:
      "Seeking a data-driven Product Manager to own the Product Roadmap, write crisp PRD & Specs, run A/B Experimentation, optimize North Star Metrics, lead Go-To-Market (GTM) launches, and iterate on Pricing & Packaging.",
    latexRewrites: [
      {
        before: "Worked with engineers on new onboarding flow and user interviews.",
        latex:
          "\\resumeItem{Spearheaded self-serve onboarding overhaul via \\textbf{A/B Experimentation} and \\textbf{SQL Funnel Telemetry}, lifting activation +19\\% (\\$1.2M ARR).}",
        gain: "+15% PM Signal",
      },
    ],
    criteria: [
      { label: "Product Sense & Strategy", score: 92, note: "Clear roadmap & funnel ownership" },
      { label: "Experimentation & Metrics Rigor", score: 90, note: "Strong A/B & SQL proof" },
      { label: "Cross-Functional Execution", score: 89, note: "3 squads shipped on time" },
      { label: "Customer & GTM Impact", score: 88, note: "$1.2M ARR quantified" },
    ],
  },
  {
    id: "finance-strategy",
    label: "Finance & Strategy",
    targetRole: "Investment Banking / Corporate Strategy Analyst",
    company: "Bulge Bracket / MBB Tier",
    candidateName: "Kabir Malhotra · Economics & Finance '26",
    headline: "DCF & LBO Valuation · M&A Due Diligence · Capital Allocation",
    matchScore: 88,
    skills: [
      { name: "DCF & LBO Modeling", category: "Core Systems", confidence: 95, matched: true },
      { name: "M&A Due Diligence", category: "Infra & Scale", confidence: 90, matched: true },
      { name: "EBITDA & P&L Ownership", category: "Evals", confidence: 88, matched: true },
      { name: "Market Sizing", category: "AI Stack", confidence: 86, matched: true },
    ],
    missingKeywords: [
      {
        keyword: "GAAP / IFRS",
        impactDelta: 4,
        latexInjection:
          "\\resumeItem{Reconciled cross-border \\textbf{GAAP / IFRS} revenue recognition schedules during \\$310M tech buyout diligence.}",
      },
      {
        keyword: "Sensitivity Analysis",
        impactDelta: 3,
        latexInjection:
          "\\resumeItem{Built Monte Carlo \\textbf{Sensitivity Analysis} tables across WACC and terminal EBITDA multiples for IC memo.}",
      },
    ],
    resumeLines: [
      {
        section: "INTERNSHIP · TMT INVESTMENT BANKING",
        text: "Constructed 3-statement DCF & LBO Modeling and M&A Due Diligence workbooks for $420M software carve-out.",
        highlightedSkills: ["DCF & LBO Modeling", "M&A Due Diligence"],
      },
      {
        section: "PORTFOLIO · CORPORATE FP&A",
        text: "Performed bottom-up Market Sizing and quarterly EBITDA & P&L Ownership reviews identifying $14M working-capital savings.",
        highlightedSkills: ["Market Sizing", "EBITDA & P&L Ownership"],
      },
    ],
    jdTitle: "Financial Analyst — M&A & Corporate Strategy",
    jdSummary:
      "Hiring an analytical Finance & Strategy Analyst skilled in DCF & LBO Modeling, M&A Due Diligence, GAAP / IFRS accounting, Sensitivity Analysis, Market Sizing, and executive EBITDA & P&L Ownership.",
    latexRewrites: [
      {
        before: "Built Excel models for M&A deal evaluations and client decks.",
        latex:
          "\\resumeItem{Built 3-statement \\textbf{DCF \\& LBO} and \\textbf{Sensitivity Analysis} models for \\$420M SaaS carve-out, surfacing \\$14M in synergies.}",
        gain: "+16% Finance Signal",
      },
    ],
    criteria: [
      { label: "Financial Modeling & Valuation", score: 94, note: "Strong DCF/LBO deal exposure" },
      { label: "Commercial & Strategic Rigor", score: 89, note: "Clear carve-out thesis" },
      { label: "Quantified P&L / Deal Impact", score: 91, note: "$420M deal & $14M savings" },
      { label: "Executive Clarity & Structure", score: 87, note: "Add GAAP/IFRS specificity" },
    ],
  },
  {
    id: "hr-talent",
    label: "HR & Talent Acquisition",
    targetRole: "People Operations & Talent Acquisition Partner",
    company: "High-Growth Tech & Fortune 500",
    candidateName: "Neha Kulkarni · MBA HR '26",
    headline: "Full-Cycle Recruiting · Workday HRIS · Employee Relations & Payroll Compliance",
    matchScore: 91,
    skills: [
      { name: "Talent Acquisition", category: "Core Systems", confidence: 95, matched: true },
      { name: "HRIS / Workday", category: "Infra & Scale", confidence: 92, matched: true },
      { name: "Employee Relations", category: "Evals", confidence: 90, matched: true },
      { name: "Onboarding & Retention", category: "AI Stack", confidence: 89, matched: true },
      { name: "ATS Screening", category: "Core Systems", confidence: 93, matched: true },
    ],
    missingKeywords: [
      {
        keyword: "Payroll Compliance",
        impactDelta: 4,
        latexInjection:
          "\\resumeItem{Audited multi-state \\textbf{Payroll Compliance} and benefits filings for 320+ employees with 99.8\\% accuracy.}",
      },
      {
        keyword: "Stakeholder Management",
        impactDelta: 3,
        latexInjection:
          "\\resumeItem{Led \\textbf{Stakeholder Management} calibration reviews with 18 hiring managers, cutting offer turnaround by 35\\%.}",
      },
    ],
    resumeLines: [
      {
        section: "EXPERIENCE · TALENT ACQUISITION & HR INTERN",
        text: "Owned full-cycle Talent Acquisition and ATS Screening in Greenhouse & Workday HRIS, closing 42 technical & business hires in 16 weeks.",
        highlightedSkills: ["Talent Acquisition", "ATS Screening", "HRIS / Workday"],
      },
      {
        section: "PEOPLE OPS · ONBOARDING & EMPLOYEE RELATIONS",
        text: "Redesigned 90-day Onboarding & Retention playbooks and supported Employee Relations reviews across 250+ employees.",
        highlightedSkills: ["Onboarding & Retention", "Employee Relations"],
      },
    ],
    jdTitle: "HR & People Operations Specialist",
    jdSummary:
      "Seeking an HR & People Operations Specialist experienced in Talent Acquisition, HRIS / Workday, ATS Screening, Payroll Compliance, Employee Relations, Onboarding & Retention, and Stakeholder Management.",
    latexRewrites: [
      {
        before: "Handled hiring coordination and employee onboarding tasks.",
        latex:
          "\\resumeItem{Led full-cycle \\textbf{Talent Acquisition} and \\textbf{Workday HRIS} onboarding for 42+ hires, cutting time-to-fill by 28\\% and lifting 90-day retention to 94\\%.}",
        gain: "+15% HR Signal",
      },
    ],
    criteria: [
      { label: "Talent & Lifecycle Execution", score: 93, note: "Strong 42+ hires & retention proof" },
      { label: "HRIS, ATS & Compliance Tools", score: 91, note: "Workday & Greenhouse verified" },
      { label: "Measurable Retention & Hiring KPIs", score: 89, note: "Add payroll audit numbers" },
      { label: "ATS Formatting & Readability", score: 95, note: "Clear HR structure & verbs" },
    ],
  },
];

export interface InterviewPersona {
  id: "dist-lead" | "ai-arch" | "bar-raiser" | "hr-lead";
  mode?: "technical" | "hr";
  name: string;
  title: string;
  companyTag: string;
  focus: string;
  problemTitle: string;
  difficulty: string;
  prompt: string;
  constraints: string[];
  starterCode: Record<"python" | "typescript" | "cpp", string>;
  initialTranscript: Array<{
    speaker: "AI" | "Candidate";
    time: string;
    text: string;
  }>;
  followUpProbes: string[];
  edgeCases: Array<{ id: string; label: string; verified: boolean }>;
  rubric: Array<{ label: string; score: number }>;
  complexity: { time: string; space: string; verdict: string };
}

export const INTERVIEW_PERSONAS: InterviewPersona[] = [
  {
    id: "ai-arch",
    name: "Dr. Elena Vance",
    title: "AI Infrastructure Architect",
    companyTag: "Frontier Lab · Inference",
    focus: "KV-Cache Paging, Prefix Sharing & Token Throughput",
    problemTitle: "Prefix-Aware KV-Cache Eviction & Router",
    difficulty: "2026–2030 L4/MTS",
    prompt:
      "Design an O(1) prefix-aware KV-cache block manager for an LLM serving engine. Shared system-prompt blocks must be reference-counted and pinned during active decoding, while unreferenced blocks evict in LRU order when GPU HBM pressure exceeds threshold.",
    constraints: [
      "Target 100k+ requests/min with zero global lock contention",
      "Support copy-on-write prefix sharing across concurrent agent sessions",
      "Strict O(1) allocate, pin, unpin, and evict operations",
    ],
    starterCode: {
      python: `from collections import OrderedDict
from dataclasses import dataclass

@dataclass
class KVBlock:
    block_id: int
    prefix_hash: str
    ref_count: int = 0

class PagedKVManager:
    def __init__(self, capacity_blocks: int) -> None:
        self.capacity = capacity_blocks
        self.pinned: dict[str, KVBlock] = {}
        self.evictable: OrderedDict[str, KVBlock] = OrderedDict()

    def acquire_prefix(self, prefix_hash: str) -> KVBlock:
        if prefix_hash in self.pinned:
            blk = self.pinned[prefix_hash]
            blk.ref_count += 1
            return blk
        if prefix_hash in self.evictable:
            blk = self.evictable.pop(prefix_hash)
            blk.ref_count = 1
            self.pinned[prefix_hash] = blk
            return blk
        if len(self.pinned) + len(self.evictable) >= self.capacity:
            if not self.evictable:
                raise MemoryError("GPU HBM saturated: all KV blocks pinned")
            self.evictable.popitem(last=False)
        blk = KVBlock(block_id=len(self.pinned) + 1, prefix_hash=prefix_hash, ref_count=1)
        self.pinned[prefix_hash] = blk
        return blk`,
      typescript: `type KVBlock = {
  blockId: number;
  prefixHash: string;
  refCount: number;
};

export class PagedKVManager {
  private pinned = new Map<string, KVBlock>();
  private evictable = new Map<string, KVBlock>();

  constructor(private readonly capacity: number) {}

  acquirePrefix(prefixHash: string): KVBlock {
    const active = this.pinned.get(prefixHash);
    if (active) {
      active.refCount += 1;
      return active;
    }
    const cached = this.evictable.get(prefixHash);
    if (cached) {
      this.evictable.delete(prefixHash);
      cached.refCount = 1;
      this.pinned.set(prefixHash, cached);
      return cached;
    }
    if (this.pinned.size + this.evictable.size >= this.capacity) {
      const oldestKey = this.evictable.keys().next().value;
      if (!oldestKey) throw new Error("HBM_OOM: All KV blocks pinned");
      this.evictable.delete(oldestKey);
    }
    const blk: KVBlock = { blockId: this.pinned.size + 1, prefixHash, refCount: 1 };
    this.pinned.set(prefixHash, blk);
    return blk;
  }
}`,
      cpp: `#include <unordered_map>
#include <list>
#include <string>
#include <stdexcept>

struct KVBlock {
    int block_id;
    std::string prefix_hash;
    int ref_count = 0;
};

class PagedKVManager {
    size_t capacity_;
    std::unordered_map<std::string, KVBlock> pinned_;
    std::list<KVBlock> lru_;
    std::unordered_map<std::string, std::list<KVBlock>::iterator> lru_idx_;
public:
    explicit PagedKVManager(size_t cap) : capacity_(cap) {}
    KVBlock& acquire_prefix(const std::string& hash) {
        if (auto it = pinned_.find(hash); it != pinned_.end()) {
            it->second.ref_count++;
            return it->second;
        }
        // Promote from evictable LRU -> pinned in O(1)
        if (auto idx = lru_idx_.find(hash); idx != lru_idx_.end()) {
            KVBlock blk = *idx->second;
            lru_.erase(idx->second);
            lru_idx_.erase(idx);
            blk.ref_count = 1;
            return pinned_.emplace(hash, std::move(blk)).first->second;
        }
        if (pinned_.size() + lru_.size() >= capacity_) {
            if (lru_.empty()) throw std::runtime_error("HBM_OOM");
            lru_idx_.erase(lru_.back().prefix_hash);
            lru_.pop_back();
        }
        KVBlock fresh{static_cast<int>(pinned_.size() + 1), hash, 1};
        return pinned_.emplace(hash, std::move(fresh)).first->second;
    }
};`,
    },
    initialTranscript: [
      {
        speaker: "AI",
        time: "00:12",
        text: "Welcome to the AI Infra Arena. Walk me through how you prevent pinned shared-prefix blocks from starving new inference requests under HBM pressure.",
      },
      {
        speaker: "Candidate",
        time: "00:44",
        text: "I separate pinned active blocks from the evictable OrderedDict/LRU pool using explicit reference counting, and trigger preemption backpressure if evictable is empty.",
      },
      {
        speaker: "AI",
        time: "01:08",
        text: "Good. Now extend `release_prefix` and explain how you handle multi-worker shard routing so identical system prompts co-locate on the same GPU replica.",
      },
    ],
    followUpProbes: [
      "What happens when an agent stream disconnects mid-decode without calling release_prefix?",
      "How would you implement radix-tree prefix matching instead of full-prefix hashing?",
      "Show how consistent hashing with bounded loads avoids hot-shard saturation.",
    ],
    edgeCases: [
      { id: "oom", label: "All blocks pinned (HBM OOM guard)", verified: true },
      { id: "cow", label: "Copy-on-Write prefix fork safety", verified: true },
      { id: "leak", label: "Orphaned stream TTL lease expiry", verified: false },
      { id: "race", label: "Concurrent promote/evict atomicity", verified: true },
    ],
    rubric: [
      { label: "AI-Native Systems Depth", score: 94 },
      { label: "Complexity & Memory Discipline", score: 92 },
      { label: "Failure & OOM Isolation", score: 86 },
      { label: "Trade-Off Communication", score: 91 },
    ],
    complexity: {
      time: "O(1) avg",
      space: "O(C_blocks)",
      verdict: "Optimal HBM Path",
    },
  },
  {
    id: "dist-lead",
    name: "Marcus Chen",
    title: "Distributed Systems Lead",
    companyTag: "Hyperscale Cloud Infra",
    focus: "Tail Latency, Consensus & Adaptive Load Shedding",
    problemTitle: "Sliding-Window Distributed Token Bucket",
    difficulty: "2026–2030 SDE-1/2",
    prompt:
      "Implement a fault-tolerant, multi-tenant rate limiter for an AI gateway enforcing both Requests-Per-Minute (RPM) and Tokens-Per-Minute (TPM) budgets with sub-2ms overhead and graceful degradation if Redis/state shards lag.",
    constraints: [
      "Atomic dual-budget check (RPM + estimated TPM + post-stream reconciliation)",
      "Protect P99 latency under 50k RPS burst traffic",
      "Prevent thundering-herd retries with jittered Retry-After headers",
    ],
    starterCode: {
      python: `import time
from dataclasses import dataclass

@dataclass
class BucketState:
    tokens: float
    last_refill: float

class AdaptiveDualLimiter:
    def __init__(self, tpm_cap: float, refill_per_sec: float) -> None:
        self.cap = tpm_cap
        self.rate = refill_per_sec
        self.tenants: dict[str, BucketState] = {}

    def allow(self, tenant_id: str, cost: float, now: float | None = None) -> tuple[bool, float]:
        ts = now if now is not None else time.monotonic()
        st = self.tenants.get(tenant_id)
        if st is None:
            st = BucketState(tokens=self.cap, last_refill=ts)
            self.tenants[tenant_id] = st
        elapsed = max(0.0, ts - st.last_refill)
        st.tokens = min(self.cap, st.tokens + elapsed * self.rate)
        st.last_refill = ts
        if st.tokens >= cost:
            st.tokens -= cost
            return True, st.tokens
        retry_after = (cost - st.tokens) / self.rate
        return False, retry_after`,
      typescript: `type BucketState = { tokens: number; lastRefill: number };

export class AdaptiveDualLimiter {
  private tenants = new Map<string, BucketState>();
  constructor(private readonly cap: number, private readonly ratePerSec: number) {}

  allow(tenantId: string, cost: number, nowSec = Date.now() / 1000) {
    const state = this.tenants.get(tenantId) ?? { tokens: this.cap, lastRefill: nowSec };
    const elapsed = Math.max(0, nowSec - state.lastRefill);
    state.tokens = Math.min(this.cap, state.tokens + elapsed * this.ratePerSec);
    state.lastRefill = nowSec;
    if (state.tokens >= cost) {
      state.tokens -= cost;
      this.tenants.set(tenantId, state);
      return { allowed: true, remaining: state.tokens };
    }
    this.tenants.set(tenantId, state);
    return { allowed: false, retryAfter: (cost - state.tokens) / this.ratePerSec };
  }
}`,
      cpp: `#include <unordered_map>
#include <algorithm>
#include <string>

struct Bucket { double tokens; double last_ts; };

class AdaptiveDualLimiter {
    double cap_, rate_;
    std::unordered_map<std::string, Bucket> tenants_;
public:
    AdaptiveDualLimiter(double cap, double rate) : cap_(cap), rate_(rate) {}
    bool allow(const std::string& id, double cost, double now_sec) {
        auto [it, inserted] = tenants_.try_emplace(id, Bucket{cap_, now_sec});
        double elapsed = std::max(0.0, now_sec - it->second.last_ts);
        it->second.tokens = std::min(cap_, it->second.tokens + elapsed * rate_);
        it->second.last_ts = now_sec;
        if (it->second.tokens >= cost) {
            it->second.tokens -= cost;
            return true;
        }
        return false;
    }
};`,
    },
    initialTranscript: [
      {
        speaker: "AI",
        time: "00:15",
        text: "Let's evaluate your distributed rate limiter. Right now your cost is deducted upfront—how do you reconcile when actual completion tokens are 4x lower than max_tokens?",
      },
      {
        speaker: "Candidate",
        time: "00:49",
        text: "We reserve worst-case estimated tokens pre-flight, then emit an async credit refund delta once the streaming response finishes.",
      },
      {
        speaker: "AI",
        time: "01:14",
        text: "Solid. What happens if your central Redis cluster experiences a 400ms network partition?",
      },
    ],
    followUpProbes: [
      "How do you batch local token leases to avoid hitting Redis on every streaming chunk?",
      "Explain why monotonic clocks matter versus wall-clock time across nodes.",
      "How would you prevent a single noisy tenant from exhausting gateway file descriptors?",
    ],
    edgeCases: [
      { id: "clock", label: "Monotonic clock skew protection", verified: true },
      { id: "refund", label: "Post-stream TPM credit refund", verified: true },
      { id: "degrade", label: "Local L1 lease fallback on partition", verified: false },
      { id: "jitter", label: "Decorrelated jitter Retry-After", verified: true },
    ],
    rubric: [
      { label: "Concurrency & Partition Safety", score: 91 },
      { label: "Complexity & Memory Discipline", score: 95 },
      { label: "Tail-Latency Mitigation", score: 88 },
      { label: "Trade-Off Communication", score: 90 },
    ],
    complexity: {
      time: "O(1) per req",
      space: "O(T_tenants)",
      verdict: "Sub-ms Fast Path",
    },
  },
  {
    id: "bar-raiser",
    name: "Priya Natarajan",
    title: "FAANG Bar-Raiser",
    companyTag: "L3/L4 Core Bar-Raiser",
    focus: "Algorithmic Rigor, DAG Scheduling & Edge-Case Proof",
    problemTitle: "Parallel Agent Tool-Call DAG Scheduler",
    difficulty: "2026–2030 Bar-Raiser",
    prompt:
      "Given a directed acyclic graph of AI tool calls with dependencies, execution durations, and a max concurrency cap K, compute the minimum wall-clock completion time and detect cycles or deadlocks.",
    constraints: [
      "Handle up to 10^5 tool nodes without recursion stack overflow",
      "Respect strict max parallel worker slots K",
      "Return deterministic topological execution schedule",
    ],
    starterCode: {
      python: `import heapq
from collections import defaultdict, deque

def min_dag_schedule(
    n: int, durations: list[int], deps: list[tuple[int, int]], k: int
) -> int:
    adj = defaultdict(list)
    indeg = [0] * n
    for u, v in deps:
        adj[u].append(v)
        indeg[v] += 1

    ready = deque([i for i in range(n) if indeg[i] == 0])
    running: list[tuple[int, int]] = []  # (finish_time, node)
    now = 0
    done = 0

    while ready or running:
        while ready and len(running) < k:
            node = ready.popleft()
            heapq.heappush(running, (now + durations[node], node))
        if not running:
            break
        now, finished = heapq.heappop(running)
        done += 1
        for nxt in adj[finished]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                ready.append(nxt)

    if done != n:
        raise ValueError("Cycle detected in agent tool-call graph")
    return now`,
      typescript: `export function minDagSchedule(
  n: number,
  durations: number[],
  deps: Array<[number, number]>,
  k: number
): number {
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indeg = new Array<number>(n).fill(0);
  for (const [u, v] of deps) {
    adj[u].push(v);
    indeg[v] += 1;
  }
  const ready: number[] = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) ready.push(i);
  const running: Array<{ end: number; node: number }> = [];
  let now = 0;
  let done = 0;

  while (ready.length > 0 || running.length > 0) {
    while (ready.length > 0 && running.length < k) {
      const node = ready.shift()!;
      running.push({ end: now + durations[node], node });
      running.sort((a, b) => a.end - b.end);
    }
    const next = running.shift();
    if (!next) break;
    now = next.end;
    done += 1;
    for (const v of adj[next.node]) {
      indeg[v] -= 1;
      if (indeg[v] === 0) ready.push(v);
    }
  }
  if (done !== n) throw new Error("Cycle detected in tool-call DAG");
  return now;
}`,
      cpp: `#include <vector>
#include <queue>
#include <stdexcept>

int minDagSchedule(int n, const std::vector<int>& dur,
                   const std::vector<std::pair<int,int>>& deps, int k) {
    std::vector<std::vector<int>> adj(n);
    std::vector<int> indeg(n, 0);
    for (auto [u, v] : deps) { adj[u].push_back(v); indeg[v]++; }
    std::queue<int> ready;
    for (int i = 0; i < n; ++i) if (indeg[i] == 0) ready.push(i);
    using P = std::pair<int, int>;
    std::priority_queue<P, std::vector<P>, std::greater<P>> pq;
    int now = 0, done = 0;
    while (!ready.empty() || !pq.empty()) {
        while (!ready.empty() && static_cast<int>(pq.size()) < k) {
            int u = ready.front(); ready.pop();
            pq.push({now + dur[u], u});
        }
        if (pq.empty()) break;
        auto [fin, u] = pq.top(); pq.pop();
        now = fin; done++;
        for (int v : adj[u]) if (--indeg[v] == 0) ready.push(v);
    }
    if (done != n) throw std::runtime_error("Cycle detected");
    return now;
}`,
    },
    initialTranscript: [
      {
        speaker: "AI",
        time: "00:10",
        text: "You've written a greedy FIFO ready queue with a min-heap of active workers. Is FIFO always optimal for minimizing makespan when K workers are constrained?",
      },
      {
        speaker: "Candidate",
        time: "00:41",
        text: "Good catch—FIFO isn't optimal for weighted critical paths. Prioritizing the ready queue by longest remaining critical-path length reduces idle tail bubbles.",
      },
      {
        speaker: "AI",
        time: "01:05",
        text: "Exact bar-raiser insight. How do you compute the critical-path heuristic in O(V + E) before the simulation loop starts?",
      },
    ],
    followUpProbes: [
      "What happens if two tasks finish at the exact same timestamp `now`? Does your loop pop all simultaneous completions before dispatching?",
      "Prove your cycle check handles disconnected subgraphs accurately.",
      "How would you handle speculative cancellation if a verifier node fails early?",
    ],
    edgeCases: [
      { id: "sim", label: "Simultaneous finish timestamp batching", verified: false },
      { id: "cycle", label: "Disconnected cycle detection", verified: true },
      { id: "crit", label: "Critical-path priority heuristic", verified: true },
      { id: "kzero", label: "k=1 sequential degeneracy guard", verified: true },
    ],
    rubric: [
      { label: "Algorithmic Optimality", score: 93 },
      { label: "Complexity & Heap Discipline", score: 96 },
      { label: "Edge-Case Rigor", score: 87 },
      { label: "Bar-Raiser Ownership", score: 92 },
    ],
    complexity: {
      time: "O((V+E) log K)",
      space: "O(V + E)",
      verdict: "Near-Optimal DAG",
    },
  },
  {
    id: "hr-lead",
    mode: "hr",
    name: "Maya Lin",
    title: "HR & People Operations Lead",
    companyTag: "People & Talent",
    focus: "Talent Acquisition, Employee Relations & Stakeholder Alignment",
    problemTitle: "Scaling High-Velocity Hiring & 90-Day Retention",
    difficulty: "HR / People Ops",
    prompt:
      "A fast-growing product org needs to hire 40 engineers and product managers in 90 days while time-to-fill has crept up to 68 days and early-attrition is 18%. Walk through your Talent Acquisition, Workday/ATS workflow, and onboarding plan—and use the notes editor to outline your structured rubric.",
    constraints: [
      "Cut time-to-fill under 38 days without lowering hiring bar",
      "Partner with 12+ hiring managers on structured scorecards",
      "Ensure Payroll Compliance and measurable 90-day retention",
    ],
    starterCode: {
      python: `# HR Case Notes — Structured Recruiting & Retention Plan
# 1. Pipeline Audit (ATS Screening + Workday HRIS)
- Audit stage drop-offs between Recruiter Screen and HM Onsite
- Calibrate structured interview scorecards across 12 hiring managers

# 2. 30-60-90 Day Onboarding & Employee Relations
- Automate pre-boarding compliance & payroll setup 7 days pre-start
- Run 30-day & 60-day stay interviews to catch early churn risks`,
      typescript: `// STAR Answer Outline — People Operations Case
export const hrActionPlan = {
  situation: "68-day time-to-fill and 18% 90-day attrition across 40 open roles",
  task: "Standardize ATS screening, calibrate interviewers, and fix onboarding",
  actions: [
    "Introduce 48-hour SLA on Workday/Greenhouse feedback",
    "Train hiring managers on bias-free structured rubrics",
    "Launch 30/60/90-day onboarding buddy & pulse check-ins",
  ],
  expectedResult: "Time-to-fill < 36 days, 90-day retention >= 94%",
};`,
      cpp: `/* HR & Compliance Checklist
 * [x] Standardized ATS Screening Criteria
 * [x] Multi-State Payroll & Benefits Audit
 * [ ] Hiring Manager Calibration Workshop
 * [ ] 90-Day Retention Survey & KPI Dashboard
 */`,
    },
    initialTranscript: [
      {
        speaker: "AI",
        time: "00:10",
        text: "Welcome! Walk me through how you would diagnose why time-to-fill jumped to 68 days, and how you get busy hiring managers aligned on structured scorecards.",
      },
      {
        speaker: "Candidate",
        time: "00:38",
        text: "I start by pulling stage conversion metrics from our ATS to find the exact bottleneck, then run a 30-minute calibration session with each hiring manager.",
      },
      {
        speaker: "AI",
        time: "01:02",
        text: "Great approach. How do you ensure early onboarding and employee relations support keep 90-day retention above 94%?",
      },
    ],
    followUpProbes: [
      "How do you handle a hiring manager who insists on bypassing structured scorecards for speed?",
      "What KPIs do you track weekly in Workday or Greenhouse to prove Talent Acquisition ROI?",
      "Tell me about a difficult Employee Relations or compensation negotiation you navigated.",
    ],
    edgeCases: [
      { id: "sla", label: "48h interviewer feedback SLA", verified: true },
      { id: "bias", label: "Structured bias-free rubric", verified: true },
      { id: "payroll", label: "Pre-start payroll & compliance check", verified: false },
      { id: "stay", label: "30/60/90-day retention check-ins", verified: true },
    ],
    rubric: [
      { label: "STAR Structure & Clarity", score: 93 },
      { label: "HRIS & Recruiting Metrics", score: 91 },
      { label: "Stakeholder Empathy & Pushback", score: 89 },
      { label: "Compliance & Retention Rigor", score: 92 },
    ],
    complexity: {
      time: "36d Target",
      space: "94% Retention",
      verdict: "Strong People Ops",
    },
  },
];

export interface CompanyBenchmark {
  id: "openai" | "google" | "anthropic" | "meta";
  name: string;
  barNote: string;
  scores: number[]; // matches RADAR_AXES order
}

export const RADAR_AXES = [
  "AI Infrastructure",
  "Distributed Systems",
  "Agentic Workflows",
  "Post-Training & Evals",
  "System Design",
  "Algorithmic Rigor",
] as const;

export const COMPANY_BENCHMARKS: CompanyBenchmark[] = [
  {
    id: "openai",
    name: "OpenAI",
    barNote: "Heavy bias toward inference throughput, GPU kernels & agent evals.",
    scores: [92, 86, 94, 91, 88, 87],
  },
  {
    id: "google",
    name: "Google",
    barNote: "Deep L3/L4 algorithmic rigor, large-scale distributed storage & TPUs.",
    scores: [84, 94, 82, 80, 93, 96],
  },
  {
    id: "anthropic",
    name: "Anthropic",
    barNote: "Safety-critical eval harnesses, deterministic tool sandboxes & scaling.",
    scores: [90, 88, 95, 96, 89, 88],
  },
  {
    id: "meta",
    name: "Meta",
    barNote: "High-velocity PyTorch internals, multi-region infra & product scale.",
    scores: [89, 93, 85, 83, 92, 91],
  },
];

export interface RoadmapMilestone {
  id: string;
  track:
    | "AI Infrastructure"
    | "Large-Scale Distributed Systems"
    | "Agentic AI Systems"
    | "LLM Post-Training & Evals";
  quarter: string;
  title: string;
  deliverable: string;
  impactBoost: number;
  axisIndex: number; // index in RADAR_AXES
  defaultCompleted: boolean;
  tags: string[];
}

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: "m1",
    track: "AI Infrastructure",
    quarter: "2026 · Phase 01",
    title: "PagedAttention & Continuous Batching Engine",
    deliverable: "Benchmark sub-20ms TTFT on Llama-3-8B with dynamic KV block eviction.",
    impactBoost: 8,
    axisIndex: 0,
    defaultCompleted: true,
    tags: ["PyTorch", "CUDA", "vLLM"],
  },
  {
    id: "m2",
    track: "AI Infrastructure",
    quarter: "2026 · Phase 02",
    title: "Speculative Decoding & Triton Fused Kernels",
    deliverable: "Write custom Triton RMSNorm + RoPE kernel achieving 1.9x speedup.",
    impactBoost: 7,
    axisIndex: 0,
    defaultCompleted: false,
    tags: ["Triton", "Nsight", "FP8"],
  },
  {
    id: "m3",
    track: "Large-Scale Distributed Systems",
    quarter: "2027 · Phase 01",
    title: "Raft Consensus & Sharded State Machine",
    deliverable: "Build fault-tolerant Go/Rust KV store passing Jepsen partition tests.",
    impactBoost: 9,
    axisIndex: 1,
    defaultCompleted: true,
    tags: ["Raft", "gRPC", "Go / Rust"],
  },
  {
    id: "m4",
    track: "Large-Scale Distributed Systems",
    quarter: "2027 · Phase 02",
    title: "Multi-Region Backpressure & eBPF Telemetry",
    deliverable: "Deploy adaptive load-shedder sustaining 50k RPS at <12ms P99.",
    impactBoost: 8,
    axisIndex: 4,
    defaultCompleted: false,
    tags: ["eBPF", "Kafka", "Kubernetes"],
  },
  {
    id: "m5",
    track: "Agentic AI Systems",
    quarter: "2028 · Phase 01",
    title: "Sandboxed MCP Tool-Execution Runtime",
    deliverable: "Isolate multi-step code & browser agents in microVMs with typed schemas.",
    impactBoost: 9,
    axisIndex: 2,
    defaultCompleted: true,
    tags: ["MCP", "Tool DAGs", "Sandboxes"],
  },
  {
    id: "m6",
    track: "Agentic AI Systems",
    quarter: "2028 · Phase 02",
    title: "Long-Horizon Memory Compaction & Verifiers",
    deliverable: "Sustain 200+ turn autonomous coding sessions with <4% context drift.",
    impactBoost: 7,
    axisIndex: 2,
    defaultCompleted: false,
    tags: ["Memory Graphs", "State Machines"],
  },
  {
    id: "m7",
    track: "LLM Post-Training & Evals",
    quarter: "2029–2030 · Phase 01",
    title: "Deterministic Trajectory Eval Harness",
    deliverable: "Build CI-gated SWE-bench / tool-use grading suite with pass@k variance tracking.",
    impactBoost: 8,
    axisIndex: 3,
    defaultCompleted: true,
    tags: ["Evals", "Rubrics", "CI Gates"],
  },
  {
    id: "m8",
    track: "LLM Post-Training & Evals",
    quarter: "2029–2030 · Phase 02",
    title: "RLVR Outcome Verifier Fine-Tuning",
    deliverable: "Train verifiable reward pipeline boosting coding pass@1 by +12%.",
    impactBoost: 9,
    axisIndex: 5,
    defaultCompleted: false,
    tags: ["RLVR", "DPO", "Reward Models"],
  },
];

export const ANALYTICS_TIMESERIES = {
  "7D": [
    { label: "Mon", mockScore: 79, atsScore: 84, peerMedian: 71 },
    { label: "Tue", mockScore: 82, atsScore: 86, peerMedian: 71 },
    { label: "Wed", mockScore: 81, atsScore: 88, peerMedian: 72 },
    { label: "Thu", mockScore: 86, atsScore: 90, peerMedian: 72 },
    { label: "Fri", mockScore: 89, atsScore: 92, peerMedian: 73 },
    { label: "Sat", mockScore: 91, atsScore: 94, peerMedian: 73 },
    { label: "Sun", mockScore: 94, atsScore: 98, peerMedian: 74 },
  ],
  "30D": [
    { label: "Wk 1", mockScore: 68, atsScore: 74, peerMedian: 69 },
    { label: "Wk 2", mockScore: 76, atsScore: 82, peerMedian: 70 },
    { label: "Wk 3", mockScore: 85, atsScore: 90, peerMedian: 72 },
    { label: "Wk 4", mockScore: 94, atsScore: 98, peerMedian: 74 },
  ],
  "90D": [
    { label: "Month 1", mockScore: 61, atsScore: 68, peerMedian: 67 },
    { label: "Month 2", mockScore: 78, atsScore: 85, peerMedian: 70 },
    { label: "Month 3", mockScore: 94, atsScore: 98, peerMedian: 74 },
  ],
};

export const ANALYTICS_SKILL_GAPS = [
  { skill: "Agentic Workflows & Tool Sandboxing", current: 94, target: 92, delta: "+2 above bar" },
  { skill: "Distributed Systems & Consensus", current: 91, target: 90, delta: "+1 above bar" },
  { skill: "PyTorch / CUDA Inference Optimization", current: 88, target: 92, delta: "-4 to Tier-1" },
  { skill: "LLM Post-Training & Eval Harnesses", current: 84, target: 90, delta: "-6 to Frontier" },
  { skill: "DSA & Bar-Raiser Complexity Proofs", current: 93, target: 93, delta: "Bar Met" },
];

export interface DomainRoadmapPack {
  axes: string[];
  benchmarks: Array<{ id: string; name: string; barNote: string; scores: number[] }>;
  baseScores: number[];
  milestones: Array<{
    id: string;
    track: string;
    title: string;
    deliverable: string;
    impactBoost: number;
    axisIndex: number;
    defaultCompleted: boolean;
    tags: string[];
  }>;
  skillGaps: Array<{ skill: string; current: number; target: number; delta: string }>;
}

export const DOMAIN_ROADMAP_PACKS: Record<string, DomainRoadmapPack> = {
  "HR & People Operations": {
    axes: [
      "Talent Acquisition",
      "HRIS & ATS",
      "Employee Relations",
      "Payroll & Compliance",
      "Onboarding",
      "People Analytics",
    ],
    benchmarks: [
      { id: "tech-hr", name: "Top Tech HR", barNote: "Focus on fast scaling, Greenhouse/Workday & people metrics.", scores: [92, 90, 88, 89, 91, 86] },
      { id: "enterprise", name: "Fortune 500", barNote: "Heavy focus on payroll compliance, SHRM standards & retention.", scores: [88, 92, 93, 95, 89, 85] },
      { id: "startup", name: "High-Growth", barNote: "Full-cycle recruiting agility & culture onboarding.", scores: [94, 86, 89, 84, 93, 82] },
    ],
    baseScores: [80, 78, 76, 74, 81, 75],
    milestones: [
      {
        id: "hr-1",
        track: "Recruiting & ATS",
        title: "Structured Interview Rubrics & Time-to-Fill Audit",
        deliverable: "Standardize Greenhouse/Workday stage SLAs to cut hiring cycles by 25%+.",
        impactBoost: 8,
        axisIndex: 0,
        defaultCompleted: true,
        tags: ["Talent Acquisition", "ATS", "SLAs"],
      },
      {
        id: "hr-2",
        track: "HRIS & Compliance",
        title: "Multi-State Payroll & Benefits Audit Checklist",
        deliverable: "Verify 99.8%+ payroll filing accuracy and labor law documentation.",
        impactBoost: 9,
        axisIndex: 3,
        defaultCompleted: false,
        tags: ["Payroll Compliance", "Workday", "SHRM"],
      },
      {
        id: "hr-3",
        track: "Onboarding & Retention",
        title: "30-60-90 Day Onboarding & Stay-Interview Playbook",
        deliverable: "Launch structured check-ins lifting 90-day new-hire retention above 94%.",
        impactBoost: 8,
        axisIndex: 4,
        defaultCompleted: true,
        tags: ["Onboarding", "Retention", "Culture"],
      },
      {
        id: "hr-4",
        track: "People Analytics",
        title: "Funnel Conversion & Attrition Cohort Dashboard",
        deliverable: "Track offer acceptance rate, source quality, and department retention.",
        impactBoost: 9,
        axisIndex: 5,
        defaultCompleted: false,
        tags: ["People Analytics", "Dashboards", "KPIs"],
      },
    ],
    skillGaps: [
      { skill: "Full-Cycle Talent Acquisition & ATS", current: 93, target: 90, delta: "+3 above target" },
      { skill: "Workday / HRIS Operations", current: 90, target: 88, delta: "+2 above target" },
      { skill: "Payroll Compliance & Benefits", current: 82, target: 90, delta: "-8 to target" },
      { skill: "People Analytics & Retention KPIs", current: 84, target: 88, delta: "-4 to target" },
    ],
  },
  "Product Management": {
    axes: [
      "Product Strategy",
      "A/B Testing",
      "User Research",
      "GTM Launches",
      "Data & SQL",
      "Leadership",
    ],
    benchmarks: [
      { id: "plg", name: "Top SaaS PLG", barNote: "Strong focus on activation funnels, A/B experiments & retention.", scores: [92, 94, 88, 90, 89, 87] },
      { id: "bigtech", name: "Big Tech APM", barNote: "Structured product sense, scale metrics & cross-functional clarity.", scores: [94, 91, 90, 88, 90, 92] },
    ],
    baseScores: [79, 77, 78, 75, 76, 80],
    milestones: [
      {
        id: "pm-1",
        track: "Product Strategy",
        title: "End-to-End PRD & North Star Metric Spec",
        deliverable: "Ship a clear problem statement, RICE prioritization & success metrics.",
        impactBoost: 9,
        axisIndex: 0,
        defaultCompleted: true,
        tags: ["PRD", "RICE", "Strategy"],
      },
      {
        id: "pm-2",
        track: "Experimentation",
        title: "Onboarding Funnel A/B Experiment",
        deliverable: "Design hypothesis, sample size, and retention lift analysis.",
        impactBoost: 9,
        axisIndex: 1,
        defaultCompleted: false,
        tags: ["A/B Testing", "SQL", "Activation"],
      },
      {
        id: "pm-3",
        track: "GTM & Pricing",
        title: "Pricing & Packaging Launch Case Study",
        deliverable: "Model tier upgrades and net dollar retention impact.",
        impactBoost: 8,
        axisIndex: 3,
        defaultCompleted: true,
        tags: ["GTM", "Pricing", "ARR"],
      },
    ],
    skillGaps: [
      { skill: "Product Roadmapping & PRDs", current: 92, target: 90, delta: "+2 above target" },
      { skill: "A/B Experimentation & Funnel SQL", current: 88, target: 91, delta: "-3 to target" },
      { skill: "Pricing, Packaging & Monetization", current: 81, target: 88, delta: "-7 to target" },
      { skill: "Cross-Functional GTM Execution", current: 90, target: 89, delta: "Target Met" },
    ],
  },
  "Finance & Consulting": {
    axes: [
      "DCF & LBO",
      "M&A Diligence",
      "GAAP / IFRS",
      "Market Sizing",
      "P&L Ownership",
      "Exec Comms",
    ],
    benchmarks: [
      { id: "ib", name: "Investment Banking", barNote: "Deep 3-statement, DCF, LBO & deal execution precision.", scores: [95, 93, 91, 86, 89, 88] },
      { id: "mbb", name: "Strategy / MBB", barNote: "Structured market sizing, commercial diligence & C-suite clarity.", scores: [86, 90, 84, 95, 91, 94] },
    ],
    baseScores: [80, 77, 74, 78, 79, 80],
    milestones: [
      {
        id: "fin-1",
        track: "Valuation",
        title: "3-Statement DCF & Sensitivity Model",
        deliverable: "Build dynamic WACC and terminal multiple sensitivity tables.",
        impactBoost: 9,
        axisIndex: 0,
        defaultCompleted: true,
        tags: ["DCF", "LBO", "Valuation"],
      },
      {
        id: "fin-2",
        track: "Accounting",
        title: "GAAP / IFRS Revenue Recognition Diligence",
        deliverable: "Reconcile deferred revenue & working capital adjustments.",
        impactBoost: 9,
        axisIndex: 2,
        defaultCompleted: false,
        tags: ["GAAP", "IFRS", "Due Diligence"],
      },
    ],
    skillGaps: [
      { skill: "DCF & LBO Financial Modeling", current: 94, target: 92, delta: "+2 above target" },
      { skill: "M&A Commercial Due Diligence", current: 89, target: 90, delta: "-1 to target" },
      { skill: "GAAP / IFRS Accounting Standards", current: 81, target: 89, delta: "-8 to target" },
      { skill: "Executive Deck & Market Sizing", current: 90, target: 90, delta: "Target Met" },
    ],
  },
};
