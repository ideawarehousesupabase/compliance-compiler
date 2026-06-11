export type ComplianceStatus = "Compliant" | "Partially Compliant" | "Requires Review" | "Pending";

export interface Regulation {
  id: string;
  name: string;
  jurisdiction: string;
  description: string;
  status: ComplianceStatus;
  lastUpdated: string;
  obligations: string[];
  controls: { name: string; status: ComplianceStatus }[];
  complianceScore: number;
}

export const regulations: Regulation[] = [
  {
    id: "gdpr",
    name: "GDPR",
    jurisdiction: "European Union",
    description: "The General Data Protection Regulation governs the processing of personal data of EU residents and sets strict requirements for consent, transparency, and breach notification.",
    status: "Compliant",
    lastUpdated: "2025-04-12",
    obligations: [
      "Encrypt customer personal data at rest and in transit",
      "Maintain comprehensive audit logs for data access",
      "Conduct quarterly access reviews",
      "Retain compliance evidence for 7 years",
      "Provide data subject access request workflow",
    ],
    controls: [
      { name: "Database Encryption Control", status: "Compliant" },
      { name: "Audit Monitoring Control", status: "Compliant" },
      { name: "Quarterly Access Review Control", status: "Partially Compliant" },
      { name: "DSAR Workflow Control", status: "Compliant" },
    ],
    complianceScore: 94,
  },
  {
    id: "dora",
    name: "DORA",
    jurisdiction: "European Union",
    description: "The Digital Operational Resilience Act establishes ICT risk management, incident reporting, and third-party oversight requirements for financial entities.",
    status: "Partially Compliant",
    lastUpdated: "2025-05-02",
    obligations: [
      "Maintain ICT third-party risk register",
      "Conduct annual operational resilience testing",
      "Report major ICT incidents within 4 hours",
      "Establish ICT business continuity plan",
    ],
    controls: [
      { name: "Third-Party Risk Register Control", status: "Compliant" },
      { name: "Incident Response Control", status: "Requires Review" },
      { name: "Resilience Testing Control", status: "Partially Compliant" },
    ],
    complianceScore: 78,
  },
  {
    id: "iso-27001",
    name: "ISO 27001",
    jurisdiction: "International",
    description: "International standard for information security management systems, providing a risk-based framework for protecting information assets.",
    status: "Compliant",
    lastUpdated: "2025-03-18",
    obligations: [
      "Maintain Statement of Applicability",
      "Conduct annual ISMS internal audit",
      "Operate documented risk treatment plan",
      "Train all staff on information security",
    ],
    controls: [
      { name: "ISMS Risk Treatment Control", status: "Compliant" },
      { name: "Security Awareness Training Control", status: "Compliant" },
      { name: "Internal Audit Control", status: "Compliant" },
    ],
    complianceScore: 96,
  },
  {
    id: "online-safety-act",
    name: "Online Safety Act",
    jurisdiction: "United Kingdom",
    description: "UK regulation requiring online platforms to protect users from illegal and harmful content through risk assessments and safety duties.",
    status: "Requires Review",
    lastUpdated: "2025-05-20",
    obligations: [
      "Complete illegal content risk assessment",
      "Implement age assurance for restricted content",
      "Publish transparency reports annually",
      "Provide user reporting mechanism",
    ],
    controls: [
      { name: "Content Moderation Control", status: "Requires Review" },
      { name: "Age Assurance Control", status: "Pending" },
      { name: "Transparency Reporting Control", status: "Partially Compliant" },
    ],
    complianceScore: 62,
  },
  {
    id: "nis2",
    name: "NIS2",
    jurisdiction: "European Union",
    description: "Network and Information Security Directive 2 expands cybersecurity requirements across essential and important entities operating in the EU.",
    status: "Partially Compliant",
    lastUpdated: "2025-04-30",
    obligations: [
      "Register with national cybersecurity authority",
      "Implement multi-factor authentication org-wide",
      "Maintain supply chain security policy",
      "Report significant incidents within 24 hours",
    ],
    controls: [
      { name: "MFA Enforcement Control", status: "Compliant" },
      { name: "Supply Chain Security Control", status: "Partially Compliant" },
      { name: "Incident Notification Control", status: "Requires Review" },
    ],
    complianceScore: 74,
  },
];

export interface Control {
  id: string;
  name: string;
  description: string;
  linkedRegulation: string;
  regulationId: string;
  owner: string;
  status: ComplianceStatus;
  lastReview: string;
  evidence: { type: string; name: string; date: string }[];
  notes: string;
}

export const controls: Control[] = [
  {
    id: "ctrl-001",
    name: "Database Encryption Control",
    description: "Ensures all customer personal data is encrypted at rest using AES-256 and in transit using TLS 1.3.",
    linkedRegulation: "GDPR",
    regulationId: "gdpr",
    owner: "Aisha Khan",
    status: "Compliant",
    lastReview: "2025-04-22",
    evidence: [
      { type: "Audit Logs", name: "DB encryption verification logs Q2", date: "2025-04-20" },
      { type: "Security Review Report", name: "Annual cryptography review", date: "2025-03-01" },
      { type: "Policy Document", name: "Data Encryption Policy v3.2", date: "2025-01-15" },
    ],
    notes: "All production databases verified. Backup encryption keys rotated April 2025.",
  },
  {
    id: "ctrl-002",
    name: "Audit Monitoring Control",
    description: "Centralized logging of access and configuration changes across critical systems with 7-year retention.",
    linkedRegulation: "GDPR",
    regulationId: "gdpr",
    owner: "Marcus Lin",
    status: "Compliant",
    lastReview: "2025-05-01",
    evidence: [
      { type: "Audit Logs", name: "SIEM coverage report", date: "2025-04-28" },
      { type: "Policy Document", name: "Logging & Monitoring Standard", date: "2025-02-10" },
    ],
    notes: "SIEM coverage at 98%. Two legacy services pending integration.",
  },
  {
    id: "ctrl-003",
    name: "Quarterly Access Review Control",
    description: "Quarterly review of user access rights across all production systems and business applications.",
    linkedRegulation: "GDPR",
    regulationId: "gdpr",
    owner: "Priya Desai",
    status: "Partially Compliant",
    lastReview: "2025-03-30",
    evidence: [
      { type: "Audit Logs", name: "Q1 access review attestation", date: "2025-03-30" },
    ],
    notes: "Q2 review delayed; remediation tickets opened for 3 stale accounts.",
  },
  {
    id: "ctrl-004",
    name: "Incident Response Control",
    description: "Documented incident response plan with 4-hour notification SLA aligned to DORA requirements.",
    linkedRegulation: "DORA",
    regulationId: "dora",
    owner: "Jonas Weber",
    status: "Requires Review",
    lastReview: "2025-02-14",
    evidence: [
      { type: "Policy Document", name: "Incident Response Plan v2.0", date: "2024-11-05" },
      { type: "Security Review Report", name: "Tabletop exercise report", date: "2025-02-10" },
    ],
    notes: "Plan requires update for revised DORA reporting templates.",
  },
  {
    id: "ctrl-005",
    name: "MFA Enforcement Control",
    description: "Multi-factor authentication enforced on all employee and contractor accounts via SSO.",
    linkedRegulation: "NIS2",
    regulationId: "nis2",
    owner: "Sara Mendes",
    status: "Compliant",
    lastReview: "2025-05-10",
    evidence: [
      { type: "Audit Logs", name: "SSO MFA coverage export", date: "2025-05-10" },
    ],
    notes: "100% workforce coverage. Hardware token rollout completed.",
  },
  {
    id: "ctrl-006",
    name: "Content Moderation Control",
    description: "Automated and human moderation pipeline for user-generated content under the Online Safety Act.",
    linkedRegulation: "Online Safety Act",
    regulationId: "online-safety-act",
    owner: "Daniel Park",
    status: "Requires Review",
    lastReview: "2025-04-01",
    evidence: [
      { type: "Policy Document", name: "Content Moderation Standard v1.3", date: "2025-03-15" },
    ],
    notes: "New OSA amendment expands scope; uplift project in flight.",
  },
  {
    id: "ctrl-007",
    name: "ISMS Risk Treatment Control",
    description: "Risk treatment plan executed and tracked under the ISO 27001 ISMS.",
    linkedRegulation: "ISO 27001",
    regulationId: "iso-27001",
    owner: "Helena Brooks",
    status: "Compliant",
    lastReview: "2025-03-22",
    evidence: [
      { type: "Security Review Report", name: "Risk treatment status Q1", date: "2025-03-22" },
      { type: "Policy Document", name: "ISMS Risk Methodology", date: "2025-01-08" },
    ],
    notes: "All high risks treated within SLA.",
  },
];

export interface DeltaChange {
  id: string;
  title: string;
  regulation: string;
  date: string;
  summary: string;
  impact: "High" | "Medium" | "Low";
  affectedControls: string[];
  recommendedAction: string;
}

export const deltaChanges: DeltaChange[] = [
  {
    id: "d1",
    title: "Online Safety Act — Amendment on Age Assurance",
    regulation: "Online Safety Act",
    date: "2025-05-20",
    summary: "New requirements expand age assurance to all platforms hosting user-generated content accessible to minors.",
    impact: "High",
    affectedControls: ["Content Moderation Control", "Age Assurance Control"],
    recommendedAction: "Initiate age assurance vendor evaluation and update risk assessment within 30 days.",
  },
  {
    id: "d2",
    title: "GDPR — Updated EDPB Guidance on Legitimate Interest",
    regulation: "GDPR",
    date: "2025-05-04",
    summary: "Clarified balancing test requirements for processing based on legitimate interest, with updated documentation expectations.",
    impact: "Medium",
    affectedControls: ["DSAR Workflow Control", "Audit Monitoring Control"],
    recommendedAction: "Refresh legitimate interest assessments for all qualifying processing activities.",
  },
  {
    id: "d3",
    title: "DORA — Revised Incident Reporting Templates",
    regulation: "DORA",
    date: "2025-04-18",
    summary: "EBA published updated technical standards for major ICT incident reporting; revised templates take effect Q3 2025.",
    impact: "High",
    affectedControls: ["Incident Response Control"],
    recommendedAction: "Update incident response plan and runbooks before 1 September 2025.",
  },
  {
    id: "d4",
    title: "NIS2 — National Transposition Deadline Reminder",
    regulation: "NIS2",
    date: "2025-04-02",
    summary: "Multiple member states have finalized transposition; registration deadlines confirmed for in-scope entities.",
    impact: "Medium",
    affectedControls: ["Supply Chain Security Control", "Incident Notification Control"],
    recommendedAction: "Confirm registration status in each operating jurisdiction.",
  },
  {
    id: "d5",
    title: "ISO 27001 — Annex A Control Set Clarification",
    regulation: "ISO 27001",
    date: "2025-03-11",
    summary: "Editorial clarifications published; no substantive change to control requirements.",
    impact: "Low",
    affectedControls: ["ISMS Risk Treatment Control"],
    recommendedAction: "Note in next ISMS management review; no immediate action required.",
  },
];

export const complianceTrend = [
  { month: "Jan", score: 81, risk: 38 },
  { month: "Feb", score: 83, risk: 35 },
  { month: "Mar", score: 86, risk: 31 },
  { month: "Apr", score: 88, risk: 28 },
  { month: "May", score: 90, risk: 24 },
  { month: "Jun", score: 92, risk: 22 },
];

export const recentActivity = [
  { id: 1, icon: "update", text: "GDPR regulation profile updated", time: "2h ago", tone: "info" as const },
  { id: 2, icon: "plus", text: "New DORA obligation added to library", time: "5h ago", tone: "success" as const },
  { id: 3, icon: "alert", text: "Missing audit evidence detected on Control CTRL-004", time: "1d ago", tone: "warning" as const },
  { id: 4, icon: "check", text: "Quarterly compliance review completed", time: "2d ago", tone: "success" as const },
  { id: 5, icon: "update", text: "Online Safety Act amendment ingested", time: "3d ago", tone: "info" as const },
];

export const auditChecklist = [
  { id: "a1", item: "Encryption Evidence", status: "Complete" as const },
  { id: "a2", item: "Risk Register", status: "Complete" as const },
  { id: "a3", item: "Vendor Assessment", status: "Pending" as const },
  { id: "a4", item: "Access Reviews", status: "Complete" as const },
  { id: "a5", item: "Compliance Policies", status: "Complete" as const },
  { id: "a6", item: "Incident Response Runbooks", status: "Pending" as const },
  { id: "a7", item: "Business Continuity Test", status: "Complete" as const },
];

export const complianceGaps = [
  { id: "g1", title: "Q2 access review not yet attested", regulation: "GDPR", severity: "Medium" as const },
  { id: "g2", title: "Vendor assessment outstanding for 4 critical suppliers", regulation: "DORA", severity: "High" as const },
  { id: "g3", title: "Incident response plan needs DORA template refresh", regulation: "DORA", severity: "High" as const },
  { id: "g4", title: "Age assurance controls not implemented", regulation: "Online Safety Act", severity: "High" as const },
  { id: "g5", title: "Two legacy services pending SIEM integration", regulation: "GDPR", severity: "Low" as const },
];

export const reports = [
  { id: "r1", name: "Compliance Report", description: "Organization-wide compliance posture across all monitored regulations.", updated: "2025-06-01" },
  { id: "r2", name: "Audit Readiness Report", description: "Evidence coverage, control maturity, and outstanding gaps for upcoming audits.", updated: "2025-05-28" },
  { id: "r3", name: "Risk Assessment Report", description: "Top compliance and operational risks with treatment status.", updated: "2025-05-20" },
  { id: "r4", name: "Regulatory Change Report", description: "Summary of regulatory changes ingested in the last 90 days and their impact.", updated: "2025-05-15" },
];

export const kpis = {
  complianceScore: 92,
  auditReadiness: 88,
  activeRegulations: 14,
  openGaps: 5,
};
