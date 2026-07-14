import type { AssessmentResult } from '@/core/types'

interface NarrativeInput {
  overallCurrent: number
  overallTarget: number
  overallGap: number
  overallTierName: string
  bindingConstraintName: string
  areas: Array<{
    name: string
    gapAvg: number
  }>
}

function getGapPhrasing(gap: number): string {
  if (gap >= 3) return 'a substantial transformation gap'
  if (gap >= 1.5) return 'a meaningful transformation gap'
  return 'a moderate transformation gap'
}

function formatNumber(num: number): string {
  return num.toFixed(1)
}

function getTargetTierName(target: number): string {
  // Map target score to nearest tier (round to nearest tier)
  const tiers = [
    { threshold: 0.5, name: 'No AI Readiness' },
    { threshold: 1.5, name: 'Experimental, Isolated AI' },
    { threshold: 2.5, name: 'Emerging AI Capability' },
    { threshold: 3.5, name: 'Structured AI Platform' },
    { threshold: 4.5, name: 'Optimized AI Factory' },
    { threshold: 5.5, name: 'Autonomous AI Infrastructure' }
  ]

  for (let i = 0; i < tiers.length; i++) {
    if (target <= tiers[i].threshold) {
      return tiers[i].name
    }
  }

  return 'Autonomous AI Infrastructure'
}

function getWidestGapArea(areas: Array<{ name: string; gapAvg: number }>): { name: string; gap: number } | null {
  if (areas.length === 0) return null

  const sorted = [...areas].sort((a, b) => b.gapAvg - a.gapAvg)
  const widest = sorted[0]

  return {
    name: widest.name,
    gap: widest.gapAvg
  }
}

export function buildNarrative(result: AssessmentResult): string {
  const input: NarrativeInput = {
    overallCurrent: result.overallCurrent,
    overallTarget: result.overallTarget,
    overallGap: result.overallGap,
    overallTierName: result.overallTier.name,
    bindingConstraintName: result.bindingConstraint.capabilityName,
    areas: result.areas.map(a => ({
      name: a.name,
      gapAvg: a.gapAvg
    }))
  }

  // Sentence 1: Position
  const positionSentence = `Your organization scores an indicative ${formatNumber(input.overallCurrent)} out of 5 — ${input.overallTierName} — across the four AI-infrastructure transformation areas.`

  // Sentence 2: Ambition & Gap
  const targetTierName = getTargetTierName(input.overallTarget)
  const gapPhrasing = getGapPhrasing(input.overallGap)
  const ambitionSentence = `Your stated 1–3 year target is ${formatNumber(input.overallTarget)} (${targetTierName}), representing ${gapPhrasing} of ${formatNumber(input.overallGap)} levels.`

  // Sentence 3: Starting Point
  const startingPointSentence = `The lowest current capability is ${input.bindingConstraintName}, a natural first focus.`

  // Sentence 4 (optional): Widest gap area
  const widestArea = getWidestGapArea(input.areas)
  let narrativeParts = [positionSentence, ambitionSentence, startingPointSentence]

  if (widestArea && widestArea.gap > 0.5) {
    const areaGapSentence = `The widest transformation gap is in ${widestArea.name} (+${formatNumber(widestArea.gap)} levels).`
    narrativeParts.push(areaGapSentence)
  }

  return narrativeParts.join(' ')
}
