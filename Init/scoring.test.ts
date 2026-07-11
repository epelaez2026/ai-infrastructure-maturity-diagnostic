import { describe, it, expect } from 'vitest';
import { rubric } from '../../rubric/rubric';
import {
  scoreAssessment,
  validateResponses,
  tierForScore,
  AssessmentValidationError,
} from '../scoring';
import type {
  AssessmentResponses,
  MaturityLevel,
} from '../../rubric/types';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** All capability ids in rubric order. */
const allCapIds: string[] = rubric.areas.flatMap((a) =>
  a.capabilities.map((c) => c.id),
);

/** Build a full, valid response set from a per-capability level function. */
function buildResponses(
  fn: (capId: string, areaCode: string, i: number) => { current: MaturityLevel; target: MaturityLevel },
): AssessmentResponses {
  const out: AssessmentResponses = [];
  let i = 0;
  for (const area of rubric.areas) {
    for (const cap of area.capabilities) {
      const { current, target } = fn(cap.id, area.code, i);
      out.push({ capabilityId: cap.id, current, target });
      i += 1;
    }
  }
  return out;
}

/** Uniform current/target across every capability. */
function uniform(current: MaturityLevel, target: MaturityLevel): AssessmentResponses {
  return buildResponses(() => ({ current, target }));
}

// ---------------------------------------------------------------------------
// Rubric integrity
// ---------------------------------------------------------------------------

describe('rubric integrity', () => {
  it('has exactly 4 transformation areas', () => {
    expect(rubric.areas).toHaveLength(4);
  });

  it('has exactly 14 capabilities distributed 3/4/3/4', () => {
    const counts = rubric.areas.map((a) => a.capabilities.length);
    expect(counts).toEqual([3, 4, 3, 4]);
    expect(allCapIds).toHaveLength(14);
  });

  it('uses the expected area codes in order', () => {
    expect(rubric.areas.map((a) => a.code)).toEqual([
      'INTENT_GOVERNANCE',
      'PLATFORM_INFRASTRUCTURE',
      'ENGINEERING_OPERATIONS',
      'VALUE_ECONOMICS',
    ]);
  });

  it('defines six tiers (0–5) with the correct names', () => {
    expect(rubric.scale.tiers.map((t) => t.name)).toEqual([
      'No AI Readiness',
      'Experimental, Isolated AI',
      'Emerging AI Capability',
      'Structured AI Platform',
      'Optimized AI Factory',
      'Autonomous AI Infrastructure',
    ]);
  });

  it('gives every capability exactly six level descriptors indexed 0–5', () => {
    for (const area of rubric.areas) {
      for (const cap of area.capabilities) {
        expect(cap.levels).toHaveLength(6);
        cap.levels.forEach((lvl, idx) => {
          expect(lvl.level).toBe(idx);
          expect(lvl.headline.length).toBeGreaterThan(0);
        });
      }
    }
  });

  it('has unique capability ids', () => {
    expect(new Set(allCapIds).size).toBe(allCapIds.length);
  });

  it('is fully American-English (no UK spellings) in names and descriptors', () => {
    const uk = /optimis|prioritis|realis|standardis|organis|utilis|centralis|modernis|behaviour/i;
    for (const area of rubric.areas) {
      expect(area.name).not.toMatch(uk);
      for (const cap of area.capabilities) {
        expect(cap.name).not.toMatch(uk);
        expect(cap.description).not.toMatch(uk);
        for (const lvl of cap.levels) {
          expect(`${lvl.headline} ${lvl.detail}`).not.toMatch(uk);
        }
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Validation
// ---------------------------------------------------------------------------

describe('validateResponses', () => {
  it('accepts a complete, in-range response set', () => {
    expect(() => validateResponses(rubric, uniform(2, 4))).not.toThrow();
  });

  it('rejects a missing capability', () => {
    const responses = uniform(2, 4).slice(1); // drop first
    expect(() => validateResponses(rubric, responses)).toThrow(
      AssessmentValidationError,
    );
  });

  it('rejects an unknown capabilityId', () => {
    const responses = uniform(2, 4);
    responses[0] = { capabilityId: 'notARealCapability', current: 2, target: 4 };
    expect(() => validateResponses(rubric, responses)).toThrow(/Unknown capabilityId/);
  });

  it('rejects a duplicate capabilityId', () => {
    const responses = uniform(2, 4);
    responses[1] = { ...responses[0] }; // duplicate the first id
    expect(() => validateResponses(rubric, responses)).toThrow(/Duplicate/);
  });

  it('rejects an out-of-range level', () => {
    const responses = uniform(2, 4);
    // @ts-expect-error deliberately invalid level for the test
    responses[0].current = 7;
    expect(() => validateResponses(rubric, responses)).toThrow(/integer 0–5/);
  });

  it('rejects a non-integer level', () => {
    const responses = uniform(2, 4);
    // @ts-expect-error deliberately invalid level for the test
    responses[0].current = 2.5;
    expect(() => validateResponses(rubric, responses)).toThrow(/integer 0–5/);
  });

  it('rejects target below current', () => {
    const responses = uniform(3, 3);
    responses[0].target = 1; // valid MaturityLevel, but violates the target>=current invariant
    expect(() => validateResponses(rubric, responses)).toThrow(/cannot be below current/);
  });

  it('allows target equal to current (zero-gap)', () => {
    expect(() => validateResponses(rubric, uniform(3, 3))).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// Tier mapping
// ---------------------------------------------------------------------------

describe('tierForScore', () => {
  it('floors an exact score to its tier', () => {
    expect(tierForScore(rubric, 0).name).toBe('No AI Readiness');
    expect(tierForScore(rubric, 2.9).name).toBe('Emerging AI Capability'); // floor → 2
    expect(tierForScore(rubric, 3.0).name).toBe('Structured AI Platform');
    expect(tierForScore(rubric, 5).name).toBe('Autonomous AI Infrastructure');
  });

  it('clamps scores outside 0–5', () => {
    expect(tierForScore(rubric, -1).level).toBe(0);
    expect(tierForScore(rubric, 9).level).toBe(5);
  });
});

// ---------------------------------------------------------------------------
// Scoring: averages and overall
// ---------------------------------------------------------------------------

describe('scoreAssessment — averages', () => {
  it('computes uniform area and overall averages', () => {
    const result = scoreAssessment(rubric, uniform(2, 4));
    for (const area of result.areas) {
      expect(area.currentAvg).toBe(2);
      expect(area.targetAvg).toBe(4);
      expect(area.gapAvg).toBe(2);
    }
    expect(result.overallCurrent).toBe(2);
    expect(result.overallTarget).toBe(4);
    expect(result.overallGap).toBe(2);
    expect(result.overallTier.name).toBe('Emerging AI Capability');
  });

  it('computes a fractional area average correctly', () => {
    // Intent & Governance has 3 capabilities. Set them 1,2,3 → avg 2.
    const igIds = rubric.areas[0].capabilities.map((c) => c.id);
    const responses = uniform(0, 0).map((r) => {
      const idx = igIds.indexOf(r.capabilityId);
      if (idx >= 0) {
        const current = (idx + 1) as MaturityLevel; // 1,2,3
        return { ...r, current, target: 5 as MaturityLevel };
      }
      return r;
    });
    const result = scoreAssessment(rubric, responses);
    const ig = result.areas.find((a) => a.code === 'INTENT_GOVERNANCE')!;
    expect(ig.currentAvg).toBeCloseTo(2, 10);
  });

  it('overall is the mean of area averages, not of raw capabilities', () => {
    // Make one 4-capability area high and the rest 0, to distinguish the two
    // averaging methods. Area averages: [0,3,0,0] → overall 0.75.
    // Raw-capability average would weight the 4-cap area more heavily.
    const platformIds = rubric.areas[1].capabilities.map((c) => c.id);
    const responses = uniform(0, 5).map((r) =>
      platformIds.includes(r.capabilityId)
        ? { ...r, current: 3 as MaturityLevel }
        : { ...r, current: 0 as MaturityLevel },
    );
    const result = scoreAssessment(rubric, responses);
    expect(result.overallCurrent).toBeCloseTo(0.75, 10); // (0+3+0+0)/4
  });
});

// ---------------------------------------------------------------------------
// Scoring: gaps, priorities, binding constraint
// ---------------------------------------------------------------------------

describe('scoreAssessment — gaps and priorities', () => {
  it('floors negative gaps at zero when target equals current', () => {
    const result = scoreAssessment(rubric, uniform(3, 3));
    expect(result.overallGap).toBe(0);
    result.areas.forEach((a) => expect(a.gapAvg).toBe(0));
    result.priorities.forEach((p) => expect(p.gap).toBe(0));
  });

  it('ranks priorities by descending gap', () => {
    // Give the last capability the biggest gap.
    const target = allCapIds[allCapIds.length - 1];
    const responses = buildResponses((capId) =>
      capId === target
        ? { current: 0 as MaturityLevel, target: 5 as MaturityLevel } // gap 5
        : { current: 2 as MaturityLevel, target: 3 as MaturityLevel }, // gap 1
    );
    const result = scoreAssessment(rubric, responses);
    expect(result.priorities[0].capabilityId).toBe(target);
    expect(result.priorities[0].gap).toBe(5);
    // Gaps must be monotonically non-increasing.
    for (let i = 1; i < result.priorities.length; i += 1) {
      expect(result.priorities[i - 1].gap).toBeGreaterThanOrEqual(
        result.priorities[i].gap,
      );
    }
  });

  it('breaks priority ties by lower current, then id (deterministic)', () => {
    // Two capabilities with equal gap (2) but different current levels.
    const [a, b] = allCapIds;
    const responses = buildResponses((capId) => {
      if (capId === a) return { current: 1 as MaturityLevel, target: 3 as MaturityLevel }; // gap 2, current 1
      if (capId === b) return { current: 3 as MaturityLevel, target: 5 as MaturityLevel }; // gap 2, current 3
      return { current: 5 as MaturityLevel, target: 5 as MaturityLevel }; // gap 0
    });
    const result = scoreAssessment(rubric, responses);
    const idxA = result.priorities.findIndex((p) => p.capabilityId === a);
    const idxB = result.priorities.findIndex((p) => p.capabilityId === b);
    // a has lower current, so it should rank ahead of b at equal gap.
    expect(idxA).toBeLessThan(idxB);
  });

  it('identifies the binding constraint as the lowest current capability', () => {
    const target = allCapIds[5];
    const responses = buildResponses((capId) =>
      capId === target
        ? { current: 0 as MaturityLevel, target: 4 as MaturityLevel }
        : { current: 3 as MaturityLevel, target: 4 as MaturityLevel },
    );
    const result = scoreAssessment(rubric, responses);
    expect(result.bindingConstraint.capabilityId).toBe(target);
    expect(result.bindingConstraint.current).toBe(0);
  });

  it('breaks binding-constraint ties deterministically by id', () => {
    // All equal current → lowest id wins.
    const result = scoreAssessment(rubric, uniform(2, 4));
    const lowestId = [...allCapIds].sort((x, y) => x.localeCompare(y))[0];
    expect(result.bindingConstraint.capabilityId).toBe(lowestId);
  });

  it('produces one priority entry per capability', () => {
    const result = scoreAssessment(rubric, uniform(2, 4));
    expect(result.priorities).toHaveLength(14);
    expect(new Set(result.priorities.map((p) => p.capabilityId)).size).toBe(14);
  });
});

// ---------------------------------------------------------------------------
// Determinism
// ---------------------------------------------------------------------------

describe('determinism', () => {
  it('produces identical results for identical input', () => {
    const responses = buildResponses((_, __, i) => ({
      current: (i % 6) as MaturityLevel,
      target: 5 as MaturityLevel,
    }));
    const a = scoreAssessment(rubric, responses);
    const b = scoreAssessment(rubric, responses);
    expect(a).toEqual(b);
  });

  it('is not affected by response ordering', () => {
    const responses = buildResponses((_, __, i) => ({
      current: (i % 6) as MaturityLevel,
      target: 5 as MaturityLevel,
    }));
    const shuffled = [...responses].reverse();
    const a = scoreAssessment(rubric, responses);
    const b = scoreAssessment(rubric, shuffled);
    expect(a).toEqual(b);
  });
});
