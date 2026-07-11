// Pure scoring engine for the AI Infrastructure Maturity self-diagnostic.
//
// Design notes (see CLAUDE.md §3):
//  - Area score      = average of its capability scores (exact for charts).
//  - Overall level   = average of the four area averages.
//  - Gap             = target − current, floored at 0, per capability/area/overall.
//  - Priorities      = capabilities sorted by descending gap (largest first).
//  - Binding constraint = the single lowest current-state capability (the
//                    client's starting point). Framed as an opportunity in the UI.
//  - This module is PURE: no I/O, no side effects, no dependency on React or the
//    DOM. All UI reads from these results; no scoring logic lives in components.

import type {
  Rubric,
  Area,
  Capability,
  MaturityLevel,
  MaturityTier,
  AssessmentResponses,
  CapabilityResponse,
  CapabilityResult,
  AreaResult,
  AssessmentResult,
  BindingConstraint,
} from './types';

/** Error thrown when assessment responses don't match the rubric. */
export class AssessmentValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AssessmentValidationError';
  }
}

const MIN_LEVEL = 0;
const MAX_LEVEL = 5;

function isValidLevel(n: number): n is MaturityLevel {
  return Number.isInteger(n) && n >= MIN_LEVEL && n <= MAX_LEVEL;
}

/** Average of a non-empty list of numbers. Exact (unrounded). */
function mean(values: number[]): number {
  if (values.length === 0) {
    throw new AssessmentValidationError('Cannot average an empty list of scores.');
  }
  return values.reduce((a, b) => a + b, 0) / values.length;
}

/** Gap = target − current, never negative. */
function gap(current: number, target: number): number {
  return Math.max(0, target - current);
}

/** Flatten the rubric into a capabilityId → { capability, areaCode } lookup. */
function indexCapabilities(rubric: Rubric): Map<string, { cap: Capability; area: Area }> {
  const index = new Map<string, { cap: Capability; area: Area }>();
  for (const area of rubric.areas) {
    for (const cap of area.capabilities) {
      index.set(cap.id, { cap, area });
    }
  }
  return index;
}

/**
 * Validate that responses cover exactly the rubric's capabilities (no missing,
 * no unknown, no duplicates) and that every level is in range with target >=
 * current. Throws AssessmentValidationError on any problem.
 */
export function validateResponses(
  rubric: Rubric,
  responses: AssessmentResponses,
): void {
  const index = indexCapabilities(rubric);
  const expectedIds = new Set(index.keys());
  const seen = new Set<string>();

  for (const r of responses) {
    if (!expectedIds.has(r.capabilityId)) {
      throw new AssessmentValidationError(
        `Unknown capabilityId: '${r.capabilityId}'.`,
      );
    }
    if (seen.has(r.capabilityId)) {
      throw new AssessmentValidationError(
        `Duplicate response for capabilityId: '${r.capabilityId}'.`,
      );
    }
    seen.add(r.capabilityId);

    if (r.current === null || !isValidLevel(r.current)) {
      throw new AssessmentValidationError(
        `current level for '${r.capabilityId}' must be an integer 0–5, got ${r.current}.`,
      );
    }
    if (r.target === null || !isValidLevel(r.target)) {
      throw new AssessmentValidationError(
        `target level for '${r.capabilityId}' must be an integer 0–5, got ${r.target}.`,
      );
    }
    // At this point, TypeScript knows current and target are non-null due to the checks above
    const current = r.current as MaturityLevel;
    const target = r.target as MaturityLevel;
    if (target < current) {
      throw new AssessmentValidationError(
        `target (${target}) cannot be below current (${current}) for '${r.capabilityId}'.`,
      );
    }
  }

  if (seen.size !== expectedIds.size) {
    const missing = [...expectedIds].filter((id) => !seen.has(id));
    throw new AssessmentValidationError(
      `Missing responses for: ${missing.join(', ')}.`,
    );
  }
}

/** Map an exact current score to its indicative tier by flooring. */
export function tierForScore(rubric: Rubric, score: number): MaturityTier {
  const clamped = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, score));
  const level = Math.floor(clamped) as MaturityLevel;
  const tier = rubric.scale.tiers.find((t) => t.level === level);
  if (!tier) {
    // Should be unreachable given a well-formed rubric.
    throw new AssessmentValidationError(`No tier defined for level ${level}.`);
  }
  return tier;
}

/**
 * Score a complete assessment against the rubric.
 * Returns per-area aggregates, overall averages, a gap-ranked priority list,
 * and the binding-constraint capability. Throws on invalid input.
 */
export function scoreAssessment(
  rubric: Rubric,
  responses: AssessmentResponses,
): AssessmentResult {
  validateResponses(rubric, responses);

  const responseById = new Map<string, CapabilityResponse>(
    responses.map((r) => [r.capabilityId, r]),
  );

  const areaResults: AreaResult[] = [];
  const allCapResults: CapabilityResult[] = [];

  for (const area of rubric.areas) {
    const capResults: CapabilityResult[] = area.capabilities.map((cap) => {
      // Non-null: validateResponses guarantees full coverage and non-null values.
      const r = responseById.get(cap.id)!;
      const current = r.current as MaturityLevel;
      const target = r.target as MaturityLevel;
      const result: CapabilityResult = {
        capabilityId: cap.id,
        capabilityName: cap.name,
        areaCode: area.code,
        current,
        target,
        gap: gap(current, target),
      };
      return result;
    });

    const currentAvg = mean(capResults.map((c) => c.current));
    const targetAvg = mean(capResults.map((c) => c.target));

    areaResults.push({
      code: area.code,
      name: area.name,
      currentAvg,
      targetAvg,
      gapAvg: Math.max(0, targetAvg - currentAvg),
      capabilities: capResults,
    });
    allCapResults.push(...capResults);
  }

  const overallCurrent = mean(areaResults.map((a) => a.currentAvg));
  const overallTarget = mean(areaResults.map((a) => a.targetAvg));

  // Priorities: largest gap first. Ties broken by lower current (more urgent),
  // then by capabilityId for deterministic, stable ordering.
  const priorities = [...allCapResults].sort((a, b) => {
    if (b.gap !== a.gap) return b.gap - a.gap;
    if (a.current !== b.current) return a.current - b.current;
    return a.capabilityId.localeCompare(b.capabilityId);
  });

  // Binding constraint: lowest current-state capability. Ties broken by
  // capabilityId for determinism.
  const bindingConstraintResult = [...allCapResults].sort((a, b) => {
    if (a.current !== b.current) return a.current - b.current;
    return a.capabilityId.localeCompare(b.capabilityId);
  })[0];

  const bindingConstraint: BindingConstraint = {
    capabilityId: bindingConstraintResult.capabilityId,
    capabilityName: bindingConstraintResult.capabilityName,
    areaCode: bindingConstraintResult.areaCode,
    current: bindingConstraintResult.current,
  };

  return {
    overallCurrent,
    overallTarget,
    overallGap: Math.max(0, overallTarget - overallCurrent),
    overallTier: tierForScore(rubric, overallCurrent),
    areas: areaResults,
    priorities,
    bindingConstraint,
  };
}
