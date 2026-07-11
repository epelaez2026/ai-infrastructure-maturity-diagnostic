// Type definitions for the AI Infrastructure Maturity rubric and assessment.
// Source of truth: CF_AI_Infrastructure_Maturity_Model_Tool_V0_4_US.xlsx (gold source).

/** Valid maturity levels on the 0–5 scale. */
export type MaturityLevel = 0 | 1 | 2 | 3 | 4 | 5;

/** Stable code for each of the four transformation areas. */
export type AreaCode =
  | 'INTENT_GOVERNANCE'
  | 'PLATFORM_INFRASTRUCTURE'
  | 'ENGINEERING_OPERATIONS'
  | 'VALUE_ECONOMICS';

/** A single named maturity tier (0–5) on the model's scale. */
export interface MaturityTier {
  level: MaturityLevel;
  name: string;
}

/** The plain-language descriptor for one capability at one level. */
export interface LevelDescriptor {
  level: MaturityLevel;
  /** Short summary shown as the answer anchor in the questionnaire. */
  headline: string;
  /** Supporting detail shown as tooltip / secondary text. */
  detail: string;
}

/** One of the 14 capabilities within a transformation area. */
export interface Capability {
  /** Stable camelCase id, safe as an object key and for analytics. */
  id: string;
  name: string;
  description: string;
  /** Exactly six descriptors, one per level 0–5, index === level. */
  levels: LevelDescriptor[];
}

/** One of the four transformation areas. */
export interface Area {
  code: AreaCode;
  name: string;
  capabilities: Capability[];
}

/** The full rubric asset consumed by the app. */
export interface Rubric {
  version: string;
  source: string;
  scale: {
    min: 0;
    max: 5;
    tiers: MaturityTier[];
  };
  areas: Area[];
}

// ---------------------------------------------------------------------------
// Assessment input/output types (used by the scoring engine)
// ---------------------------------------------------------------------------

/**
 * A client's response for one capability: current-state level, and the
 * desired 1–3-year target-state level. Both on the 0–5 scale.
 * `target` must be >= `current` for a meaningful gap (validated by the engine).
 * During questionnaire flow, either can be null; both must be set to complete.
 */
export interface CapabilityResponse {
  capabilityId: string;
  current: MaturityLevel | null;
  target: MaturityLevel | null;
}

/** The complete set of responses for an assessment (all 14 capabilities). */
export type AssessmentResponses = CapabilityResponse[];

/** Per-capability scored result including the current/target gap. */
export interface CapabilityResult {
  capabilityId: string;
  capabilityName: string;
  areaCode: AreaCode;
  current: MaturityLevel;
  target: MaturityLevel;
  /** target − current, floored at 0. */
  gap: number;
}

/** Per-area aggregated result. */
export interface AreaResult {
  code: AreaCode;
  name: string;
  /** Average of capability current scores (exact, unrounded). */
  currentAvg: number;
  /** Average of capability target scores (exact, unrounded). */
  targetAvg: number;
  /** targetAvg − currentAvg, floored at 0. */
  gapAvg: number;
  capabilities: CapabilityResult[];
}

/** The single lowest-scoring capability — the client's starting point. */
export interface BindingConstraint {
  capabilityId: string;
  capabilityName: string;
  areaCode: AreaCode;
  current: MaturityLevel;
}

/** The full result set produced by the scoring engine. */
export interface AssessmentResult {
  /** Average of the four area current averages. */
  overallCurrent: number;
  /** Average of the four area target averages. */
  overallTarget: number;
  /** overallTarget − overallCurrent, floored at 0. */
  overallGap: number;
  /** Indicative maturity tier derived from overallCurrent (floor). */
  overallTier: MaturityTier;
  areas: AreaResult[];
  /** All capability results flattened, sorted by descending gap (largest first). */
  priorities: CapabilityResult[];
  /** The lowest current-state capability (starting point / binding constraint). */
  bindingConstraint: BindingConstraint;
}
