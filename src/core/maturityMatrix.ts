// Area-level maturity narratives for the PDF maturity matrix (Slide 2).
// These describe the maturity MODEL itself (not the client's answers) — one
// narrative per transformation area at each of the 6 maturity levels (0–5).
// Source: CF AI Infrastructure Strategy client presentation (maturity matrix slide).
// Indexed by AreaCode, then by maturity level (array index 0 → Level 0 ... 5 → Level 5).

import type { AreaCode } from './types'

export const maturityMatrix: Record<AreaCode, string[]> = {
  INTENT_GOVERNANCE: [
    'No AI strategy or governance exists; initiatives are absent or disconnected from business priorities, and data readiness and oversight are lacking.',
    'AI experiments emerge in silos, driven by local teams without alignment to business goals, governance frameworks, or enterprise data strategy.',
    'Initial AI strategy and governance concepts are defined but inconsistently applied; data readiness improves, though fragmentation persists.',
    'Enterprise-wide AI strategy, governance, and data management practices are formalized, enabling consistent prioritization and controlled deployment.',
    'Governance, risk, and data frameworks are fully integrated, enabling scalable, compliant AI delivery aligned to measurable business outcomes.',
    'Dynamic, policy-driven governance operates in real time. AI strategy, risk, and data controls are continuously optimized across the enterprise.'
  ],
  PLATFORM_INFRASTRUCTURE: [
    'Infrastructure is traditional and not AI-ready, lacking accelerated compute, data pipelines, or connectivity required for AI workloads.',
    'AI workloads rely on public cloud or isolated environments; no standardized infrastructure or hybrid architecture exists.',
    'Initial infrastructure investments (e.g., GPUs, data pipelines) are introduced, but lack scalability, integration, and portability.',
    'A hybrid AI platform is established across on-prem, cloud, and edge, with standardized architectures for compute, storage, and networking.',
    'Infrastructure operates as an integrated AI Factory, optimized for performance, utilization, and cost across distributed environments.',
    'Infrastructure dynamically allocates resources across environments, optimizing performance, cost, and energy in real time.'
  ],
  ENGINEERING_OPERATIONS: [
    'No AI engineering or operational capabilities exist; processes are manual and not designed for AI workloads.',
    'AI development and operations are ad hoc, with limited tooling, no lifecycle management, and minimal operational oversight.',
    'Basic MLOps practices emerge, but remain inconsistent; monitoring, reliability, and lifecycle management are partially defined.',
    'Standardized engineering and operational practices enable reliable deployment, monitoring, and lifecycle management of AI models.',
    'Operations are highly automated and optimized, with advanced observability, performance tuning, and continuous lifecycle management.',
    'AI operations are self-optimizing, with automated tuning, predictive scaling, and continuous improvement across models and infrastructure.'
  ],
  VALUE_ECONOMICS: [
    'No AI operating model exists; roles, processes, and value tracking for AI are undefined.',
    'AI initiatives are driven by individuals or small teams, with no formal operating model or value measurement.',
    'Initial operating model and cost awareness emerge, though value realization and scaling remain limited.',
    'A defined AI operating model supports enterprise adoption, with structured service delivery and initial value tracking.',
    'Operating model enables scalable AI adoption, with integrated FinOps and clear measurement of business value.',
    'AI-driven spend model continuously optimizes cost, performance, and value, delivering enterprise-wide AI adoption.'
  ]
}
