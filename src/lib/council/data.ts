export type RoleId =
  | "strategist"
  | "analyst"
  | "operator"
  | "creator"
  | "ethicist"
  | "engineer";

export type MemberSeed = {
  id: string;
  role: RoleId;
  roleLabel: string;
  model: string;
  provider: string;
  accent: string;
  tagline: string;
  position: string;
  tags: string[];
  confidence: number;
  vote: "YES" | "NO" | "ABSTAIN";
};

export const MEMBERS: MemberSeed[] = [
  {
    id: "strategist",
    role: "strategist",
    roleLabel: "Strategist",
    model: "Claude",
    provider: "Anthropic",
    accent: "#6366F1",
    tagline: "Long-term thinking, strategic trade-offs",
    position:
      "Lead with a land-and-expand motion aimed at mid-market teams. Price on outcomes, not seats alone, and sequence integrations before a broad brand push.",
    tags: ["Pricing", "Positioning", "Sequencing"],
    confidence: 0.84,
    vote: "YES",
  },
  {
    id: "analyst",
    role: "analyst",
    roleLabel: "Analyst",
    model: "Gemini",
    provider: "Google",
    accent: "#22D3EE",
    tagline: "Data, evidence, quantified risk",
    position:
      "Unit economics support a hybrid usage-plus-seat price if expansion revenue clears 120% net retention. Current evidence is directional, not conclusive.",
    tags: ["Unit economics", "Evidence", "Retention"],
    confidence: 0.91,
    vote: "YES",
  },
  {
    id: "operator",
    role: "operator",
    roleLabel: "Operator",
    model: "GPT-4o",
    provider: "OpenAI",
    accent: "#F59E0B",
    tagline: "Execution, resources, timelines",
    position:
      "A five-partner pilot in one quarter is feasible if implementation stays inside existing CS capacity. Do not staff a new region until the playbook is written.",
    tags: ["Pilot", "Capacity", "Timeline"],
    confidence: 0.78,
    vote: "YES",
  },
  {
    id: "creator",
    role: "creator",
    roleLabel: "Creator",
    model: "Kimi",
    provider: "Moonshot",
    accent: "#EC4899",
    tagline: "Novel options and narrative",
    position:
      "The story should be time returned, not another productivity suite. Show a live council brief inside the first session so the product explains itself.",
    tags: ["Narrative", "Onboarding", "Demo"],
    confidence: 0.8,
    vote: "YES",
  },
  {
    id: "ethicist",
    role: "ethicist",
    roleLabel: "Ethicist",
    model: "Mistral",
    provider: "Mistral",
    accent: "#22C55E",
    tagline: "Fairness, safety, compliance",
    position:
      "Approve only with a published dissent record, data-minimization defaults, and a human gate before any auto-action that spends money or contacts customers.",
    tags: ["Privacy", "Governance", "Dissent"],
    confidence: 0.73,
    vote: "ABSTAIN",
  },
  {
    id: "engineer",
    role: "engineer",
    roleLabel: "Engineer",
    model: "DeepSeek",
    provider: "DeepSeek",
    accent: "#3B82F6",
    tagline: "Feasibility, architecture, cost",
    position:
      "A mock provider plus a registry-driven model layer ships the product without vendor lock-in. Stream events, store every prompt, and keep cost accounting per call.",
    tags: ["Architecture", "Cost", "Replay"],
    confidence: 0.88,
    vote: "YES",
  },
];

export const OBJECTIVE =
  "Evaluate the go-to-market strategy for a new AI-native productivity suite aimed at mid-market software companies.";

export const AGREEMENTS = [
  "Land-and-expand fits mid-market buyers.",
  "Lead with return on time, not feature lists.",
  "Integrations are a primary buying trigger.",
  "Keep a human approval gate on outbound actions.",
];

export const NEXT_STEPS = [
  "Finalize the ideal customer and pricing tiers.",
  "Ship a return-on-time calculator in the trial.",
  "Pilot with five design partners.",
  "Publish the dissent and risk record with every brief.",
];

export const EVIDENCE = [
  { title: "Market notes, 2024", kind: "PDF", meta: "Internal synthesis" },
  { title: "Competitive pricing sheet", kind: "Sheet", meta: "Updated this quarter" },
  { title: "Customer interview notes", kind: "Doc", meta: "12 interviews" },
  { title: "Segment model", kind: "Model", meta: "Draft" },
];

export const PLANS = [
  {
    name: "Starter",
    price: "$0",
    period: "per month",
    blurb: "For individuals exploring multi-agent thinking.",
    items: ["3 councils per day", "Up to 3 members", "Mock provider and your own keys", "7-day history"],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Growth",
    price: "$49",
    period: "per user / month",
    blurb: "For teams that decide in public view of the record.",
    items: ["Fair-use unlimited councils", "All six roles", "Deep thinking", "Voting dashboard and API keys", "One-year history"],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "talk to us",
    blurb: "For regulated and large organizations.",
    items: ["SSO and directory sync", "Audit export", "Policies and approvals", "Private deployment"],
    cta: "Contact sales",
    featured: false,
  },
];
