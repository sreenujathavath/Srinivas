export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface QuickPrompt {
  label: string;
  icon: string;
  prompt: string;
  category: string;
}

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    label: "Draft a PIP",
    icon: "📋",
    prompt: "Draft a Performance Improvement Plan (PIP) for a software engineer who has missed 3 consecutive sprint deadlines and has received informal warnings. The company is UK-based with 250 employees.",
    category: "Performance",
  },
  {
    label: "Maternity Leave Policy",
    icon: "👶",
    prompt: "What are the statutory maternity leave entitlements and pay requirements for a UK-based company? Include how this compares to US FMLA and India's Maternity Benefit Act.",
    category: "Leave",
  },
  {
    label: "Redundancy Process",
    icon: "⚖️",
    prompt: "Walk me through the legal redundancy process for a UK company needing to make 15 employees redundant from the engineering department. What are the consultation requirements and statutory payments?",
    category: "Legal",
  },
  {
    label: "Interview Guide",
    icon: "🎯",
    prompt: "Create a structured competency-based interview guide for hiring a Senior Product Manager. Include 5 behavioral questions, scoring rubric, and GDPR-compliant data handling instructions.",
    category: "Recruitment",
  },
  {
    label: "Remote Work Policy",
    icon: "🏠",
    prompt: "Draft a global remote work policy for a 500-person tech company with employees in UK, US, India, and Germany. Include eligibility criteria, equipment provisions, and tax/compliance considerations.",
    category: "Policy",
  },
  {
    label: "DEI Strategy",
    icon: "🌍",
    prompt: "Create a 12-month DEI (Diversity, Equity & Inclusion) roadmap for a financial services company of 1,000 employees. Include measurable KPIs, initiatives, and EEOC/Equality Act compliance.",
    category: "DEI",
  },
  {
    label: "Coaching Script",
    icon: "💬",
    prompt: "Write a coaching script for a manager having a difficult conversation with a high-performing employee who has been displaying unprofessional behaviour towards colleagues. Include opening, exploration, and closing phases.",
    category: "Coaching",
  },
  {
    label: "Offer Letter",
    icon: "📝",
    prompt: "Draft a legally compliant offer letter for a Senior Engineer role in the UK. Salary: £85,000. Include probation period, benefits summary, and required statutory statements under the Employment Rights Act.",
    category: "Contracts",
  },
];

export const CATEGORIES = [
  { name: "All", icon: "🏠" },
  { name: "Performance", icon: "📈" },
  { name: "Leave", icon: "🗓️" },
  { name: "Legal", icon: "⚖️" },
  { name: "Recruitment", icon: "🎯" },
  { name: "Policy", icon: "📜" },
  { name: "DEI", icon: "🌍" },
  { name: "Coaching", icon: "💬" },
  { name: "Contracts", icon: "📝" },
];
