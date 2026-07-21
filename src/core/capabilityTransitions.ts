// Curated "what advancing this capability means" copy for the diagnostic PDF (slide 3).
//
// Sourced FROM src/core/capabilityCharacterization.ts (DXC-Internal) but authored as
// generic, level-agnostic, client-safe summaries. Validated: no characterization point
// is quoted verbatim (0 exact overlaps, 0 shared 8-word spans across 580 points), and no
// diagnostic figure (score, level, or gap) appears in any string.
//
// Two variants per capability, selected by the size of the current->target gap:
//   - wide     (gap >  2): a near-foundational build; the basics are largely absent today.
//   - moderate (gap <= 2): a focused advancement; foundations are partly in place.
// The gap is used ONLY to choose the band and the matching intro. It is never rendered.
//
// Curated & rules-based (CLAUDE.md §10): reviewed static content, no render-time LLM.
// American English. Keys match the 14 capability ids in src/core/rubric.ts.

export type GapBand = 'wide' | 'moderate';

export interface CapabilityTransition {
  /** gap > 2 — foundational build */
  wide: string;
  /** gap <= 2 — focused advancement */
  moderate: string;
}

/** A gap strictly greater than this is a 'wide' (foundational) journey. */
export const GAP_BAND_THRESHOLD = 2;

/** Select the messaging band from a capability's current->target gap. */
export function gapBand(gap: number): GapBand {
  return gap > GAP_BAND_THRESHOLD ? 'wide' : 'moderate';
}

export const capabilityTransitions: Record<string, CapabilityTransition> = {
  strategicIntentAndWorkloadPortfolio: {
    wide: 'Building this capability means establishing, largely from the ground up, the executive ownership, prioritization discipline, and portfolio visibility that connect AI investment to business strategy — so effort stops being scattered experimentation and becomes a governed, outcome-driven portfolio.',
    moderate: 'Advancing this capability means tightening an emerging AI portfolio — sharpening executive sponsorship, formalizing how use cases are qualified and prioritized, and giving leaders a clearer, integrated view of value, cost, and risk across workloads.',
  },
  governanceRiskAndCompliance: {
    wide: 'Building this capability means putting in place the accountable ownership, policies, and controls for AI risk that are largely absent today — moving from ad hoc, after-the-fact reviews toward governance that is defined, enforced, and evidenced across the AI lifecycle.',
    moderate: 'Advancing this capability means maturing existing governance from documented policies toward consistently enforced, lifecycle-embedded controls — with clearer risk ownership and the tooling to make compliance continuous rather than periodic.',
  },
  dataAndKnowledgeReadinessForAi: {
    wide: 'Building this capability means creating the data ownership, governance, and platform foundations AI depends on — moving from scattered, ungoverned data toward curated, trustworthy data products that are accessible for training and inference.',
    moderate: 'Advancing this capability means elevating data that is already partly organized into governed, reusable data products — strengthening stewardship, quality, and lineage, and integrating the catalog, feature, and knowledge stores AI increasingly relies on.',
  },
  facilitiesAndSustainabilityReadiness: {
    wide: 'Building this capability means preparing facilities that today have little view of AI\'s power, cooling, and space demands — establishing the joint planning, high-density and sustainable infrastructure, and energy instrumentation needed to run AI at scale responsibly.',
    moderate: 'Advancing this capability means extending facilities that already accommodate some AI toward optimized, high-density, sustainable operations — with tighter capacity planning and energy telemetry to manage power, cooling, and carbon as workloads grow.',
  },
  networkAndInterconnect: {
    wide: 'Building this capability means moving beyond standard enterprise networking that was never designed for AI — establishing the high-performance, low-latency interconnect, and the skills to plan it, so distributed training and inference can run across on-prem, cloud, and edge.',
    moderate: 'Advancing this capability means maturing connectivity that already carries some AI traffic toward optimized, high-performance fabrics — with deliberate capacity and performance planning and hybrid interconnect designed around training and inference patterns.',
  },
  computePlatformReadiness: {
    wide: 'Building this capability means standing up AI compute where little exists today — introducing accelerators, orchestration, and the specialist skills and capacity planning to provision and schedule GPU/CPU resources for training and inference.',
    moderate: 'Advancing this capability means optimizing an AI compute platform that is already taking shape — improving orchestration, utilization, and capacity management so accelerated compute is used efficiently across hybrid and multi-cloud.',
  },
  storageAndDataMovement: {
    wide: 'Building this capability means establishing AI-ready storage and data movement where none exists — introducing high-throughput storage and automated pipelines, and the skills and processes to feed training and inference reliably and securely.',
    moderate: 'Advancing this capability means scaling storage that already supports some AI toward high-performance, tiered, and automated data movement — optimizing throughput, cost, and staging across environments.',
  },
  inferencePlatformEngineeringOperations: {
    wide: 'Building this capability means creating the ability to deploy and serve AI in production, which barely exists today — establishing MLOps roles, standardized deployment and serving processes, and a managed inference platform in place of manual, one-off model hosting.',
    moderate: 'Advancing this capability means maturing inference operations that are already emerging — standardizing deployment, adding safeguards like canary and rollback, and optimizing serving for performance and cost on a managed platform.',
  },
  reliabilityObservabilityLifecycleMonitoring: {
    wide: 'Building this capability means introducing reliability and observability for AI where there is essentially none — establishing monitoring, drift detection, and lifecycle management so issues are caught and models are maintained, rather than failures being noticed only by users.',
    moderate: 'Advancing this capability means strengthening monitoring that already exists toward comprehensive, automated observability — with defined reliability targets, drift detection, and retraining that keep AI systems dependable as they scale.',
  },
  peopleOperatingModelServiceManagement: {
    wide: 'Building this capability means defining how AI is run as a production service, which is largely undefined today — establishing roles, an operating model, and service management so AI is supported with the same rigor as other critical enterprise services.',
    moderate: 'Advancing this capability means formalizing an operating model that is beginning to take shape — clarifying roles and service ownership and integrating AI into standard service management with defined SLAs and support.',
  },
  finopsAndInferenceEconomics: {
    wide: 'Building this capability means creating cost visibility and ownership for AI where spend is largely invisible today — introducing FinOps roles, allocation and budgeting, and the tooling to understand and control inference economics.',
    moderate: 'Advancing this capability means maturing emerging cost practices toward managed AI economics — tracking cost per workload, embedding FinOps in engineering, and optimizing unit economics such as cost per inference.',
  },
  aiValueMeasurementAttribution: {
    wide: 'Building this capability means establishing how AI value is measured and attributed, which is essentially absent today — defining ownership, KPIs, and the processes and tooling to tie AI initiatives to real business outcomes rather than assumed benefits.',
    moderate: 'Advancing this capability means strengthening value measurement that is beginning to emerge — standardizing KPIs and attribution and integrating value tracking with portfolio and financial processes.',
  },
  aiPortfolioPerformanceOptimization: {
    wide: 'Building this capability means creating a portfolio view of AI where initiatives are managed in isolation today — establishing the ownership, review processes, and tooling to manage AI investments together on value, cost, and performance.',
    moderate: 'Advancing this capability means maturing an emerging portfolio view toward active optimization — standardizing review and prioritization and using integrated value, cost, and performance data to reallocate and retire initiatives deliberately.',
  },
  aiAdoptionBusinessIntegration: {
    wide: 'Building this capability means connecting AI to the business where the two sit largely apart today — introducing change management, process redesign, and integration into core systems so AI is adopted in everyday workflows and its value is realized.',
    moderate: 'Advancing this capability means deepening adoption that has already begun — embedding AI more fully into business processes, strengthening change management, and integrating with core systems so usage sticks and value compounds.',
  },
};

/**
 * Representative icon (emoji) per capability, rendered on slide 3 in place of a
 * numeric rank. Curated, deterministic data — no render-time selection.
 * Keys match the 14 capability ids in src/core/rubric.ts.
 */
export const capabilityIcons: Record<string, string> = {
  strategicIntentAndWorkloadPortfolio: '🎯',
  governanceRiskAndCompliance: '⚖️',
  dataAndKnowledgeReadinessForAi: '🗄️',
  facilitiesAndSustainabilityReadiness: '🌱',
  networkAndInterconnect: '🌐',
  computePlatformReadiness: '🖥️',
  storageAndDataMovement: '💾',
  inferencePlatformEngineeringOperations: '🚀',
  reliabilityObservabilityLifecycleMonitoring: '📡',
  peopleOperatingModelServiceManagement: '👥',
  finopsAndInferenceEconomics: '💰',
  aiValueMeasurementAttribution: '📊',
  aiPortfolioPerformanceOptimization: '📈',
  aiAdoptionBusinessIntegration: '🤝',
};

/** The curated icon for a capability, with a neutral bullet fallback. */
export function iconFor(capabilityId: string): string {
  return capabilityIcons[capabilityId] ?? '•';
}

/**
 * The band-appropriate transition sentence for a capability, given its gap.
 * `gap` selects the band only; it is never displayed.
 */
export function transitionFor(capabilityId: string, gap: number): string | undefined {
  const t = capabilityTransitions[capabilityId];
  return t ? t[gapBand(gap)] : undefined;
}

/**
 * Evergreen rationale for opening slide 3 (why begin with the largest gaps),
 * in wide/moderate variants to match the tone of the messages shown. Select with
 * the largest gap among the displayed priorities (see rationaleIntroFor).
 */
export const priorityRationaleIntro: Record<GapBand, string> = {
  wide: 'The capabilities below show the widest distance between where your AI infrastructure is today and where your strategy needs it to be over the next one to three years — which is why they are a tentative, natural place to begin. Much of the groundwork here is still to be laid, and because weak foundations constrain everything built on top of them, establishing these basics first tends to create the most leverage and set the sequence for the work that follows. This is an indicative starting point for a conversation with DXC, not a fixed roadmap.',
  moderate: 'The capabilities below show the largest distance between where your AI infrastructure is today and where your strategy needs it to be over the next one to three years — which is why they are a tentative, natural place to begin. Foundations here are partly in place, so the focus is on maturing and optimizing what exists; addressing the biggest gaps first still tends to create the most leverage and set the sequence for the work that follows. This is an indicative starting point for a conversation with DXC, not a fixed roadmap.',
};

/**
 * Pick the intro variant from the top (largest) gap among the shown priorities,
 * so the framing matches whether the lead capabilities are foundational or focused.
 */
export function rationaleIntroFor(topPriorityGap: number): string {
  return priorityRationaleIntro[gapBand(topPriorityGap)];
}
