import { describe, it, expect } from 'vitest'
import { buildNarrative } from './pdfNarrative'
import type { AssessmentResult } from '@/core/types'

const createMockResult = (overrides?: Partial<AssessmentResult>): AssessmentResult => {
  const base: AssessmentResult = {
    overallCurrent: 1.5,
    overallTarget: 3.5,
    overallGap: 2.0,
    overallTier: { level: 1, name: 'Experimental, Isolated AI' },
    areas: [
      { code: 'INTENT_GOVERNANCE', name: 'Intent & Governance', currentAvg: 1.0, targetAvg: 3.0, gapAvg: 2.0, capabilities: [] },
      { code: 'PLATFORM_INFRASTRUCTURE', name: 'Platform & Infrastructure', currentAvg: 1.5, targetAvg: 3.5, gapAvg: 2.0, capabilities: [] },
      { code: 'ENGINEERING_OPERATIONS', name: 'Engineering & Operations', currentAvg: 2.0, targetAvg: 3.5, gapAvg: 1.5, capabilities: [] },
      { code: 'VALUE_ECONOMICS', name: 'AI Value Realization & Economics', currentAvg: 1.5, targetAvg: 3.5, gapAvg: 2.0, capabilities: [] }
    ],
    bindingConstraint: { capabilityId: 'c1', capabilityName: 'Compute Platform Readiness', current: 0, areaCode: 'PLATFORM_INFRASTRUCTURE' },
    priorities: []
  }

  return { ...base, ...overrides }
}

describe('buildNarrative', () => {
  it('produces deterministic output (same input = same output)', () => {
    const result = createMockResult()
    const narrative1 = buildNarrative(result)
    const narrative2 = buildNarrative(result)
    expect(narrative1).toBe(narrative2)
  })

  it('includes all required components', () => {
    const result = createMockResult()
    const narrative = buildNarrative(result)

    expect(narrative).toContain('1.5 out of 5')
    expect(narrative).toContain('Experimental, Isolated AI')
    expect(narrative).toContain('3.5')
    expect(narrative).toContain('Compute Platform Readiness')
  })

  it('applies gap-band phrasing for substantial gaps (>= 3)', () => {
    const result = createMockResult({ overallGap: 3.5 })
    const narrative = buildNarrative(result)
    expect(narrative).toContain('substantial transformation gap')
  })

  it('applies gap-band phrasing for meaningful gaps (1.5-3)', () => {
    const result = createMockResult({ overallGap: 2.0 })
    const narrative = buildNarrative(result)
    expect(narrative).toContain('meaningful transformation gap')
  })

  it('applies gap-band phrasing for moderate gaps (< 1.5)', () => {
    const result = createMockResult({ overallGap: 1.0 })
    const narrative = buildNarrative(result)
    expect(narrative).toContain('moderate transformation gap')
  })

  it('includes optional 4th sentence for significant area gaps', () => {
    const result = createMockResult()
    const narrative = buildNarrative(result)
    expect(narrative).toContain('widest transformation gap')
  })

  it('omits optional 4th sentence when all area gaps are small', () => {
    const result = createMockResult({
      areas: [
        { code: 'INTENT_GOVERNANCE', name: 'Intent & Governance', currentAvg: 3.0, targetAvg: 3.2, gapAvg: 0.2, capabilities: [] },
        { code: 'PLATFORM_INFRASTRUCTURE', name: 'Platform & Infrastructure', currentAvg: 3.0, targetAvg: 3.3, gapAvg: 0.3, capabilities: [] },
        { code: 'ENGINEERING_OPERATIONS', name: 'Engineering & Operations', currentAvg: 3.0, targetAvg: 3.4, gapAvg: 0.4, capabilities: [] },
        { code: 'VALUE_ECONOMICS', name: 'AI Value Realization & Economics', currentAvg: 3.0, targetAvg: 3.1, gapAvg: 0.1, capabilities: [] }
      ]
    })
    const narrative = buildNarrative(result)
    expect(narrative).not.toContain('widest transformation gap')
  })

  it('maps target scores to tier names correctly', () => {
    const testCases = [
      { target: 0.5, expectedTier: 'No AI Readiness' },
      { target: 1.2, expectedTier: 'Experimental, Isolated AI' },
      { target: 2.3, expectedTier: 'Emerging AI Capability' },
      { target: 3.2, expectedTier: 'Structured AI Platform' },
      { target: 4.2, expectedTier: 'Optimized AI Factory' },
      { target: 4.8, expectedTier: 'Autonomous AI Infrastructure' }
    ]

    testCases.forEach(({ target, expectedTier }) => {
      const result = createMockResult({ overallTarget: target })
      const narrative = buildNarrative(result)
      expect(narrative).toContain(expectedTier)
    })
  })

  it('formats numbers to 1 decimal place', () => {
    const result = createMockResult({
      overallCurrent: 1.6666,
      overallTarget: 3.4444,
      overallGap: 1.7777
    })
    const narrative = buildNarrative(result)
    expect(narrative).toContain('1.7 out of 5')
    expect(narrative).toContain('3.4')
    expect(narrative).toContain('1.8 levels') // rounded
  })

  it('identifies widest gap area correctly', () => {
    const result = createMockResult({
      areas: [
        { code: 'INTENT_GOVERNANCE', name: 'Intent & Governance', currentAvg: 1.0, targetAvg: 3.0, gapAvg: 2.0, capabilities: [] },
        { code: 'PLATFORM_INFRASTRUCTURE', name: 'Platform & Infrastructure', currentAvg: 1.0, targetAvg: 4.0, gapAvg: 3.0, capabilities: [] }, // Widest
        { code: 'ENGINEERING_OPERATIONS', name: 'Engineering & Operations', currentAvg: 2.0, targetAvg: 3.5, gapAvg: 1.5, capabilities: [] },
        { code: 'VALUE_ECONOMICS', name: 'AI Value Realization & Economics', currentAvg: 1.5, targetAvg: 3.5, gapAvg: 2.0, capabilities: [] }
      ]
    })
    const narrative = buildNarrative(result)
    expect(narrative).toContain('Platform & Infrastructure')
    expect(narrative).toContain('+3.0 levels')
  })

  it('produces board-readable, indicative language', () => {
    const result = createMockResult()
    const narrative = buildNarrative(result)
    expect(narrative).toContain('indicative')
    expect(narrative).not.toContain('audit')
    expect(narrative).not.toContain('certified')
  })
})
