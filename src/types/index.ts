// Application-level types (separate from the scoring/rubric types)
import type { CapabilityResponse, MaturityLevel } from '@/core/types'

export type QuestionnaireStep = 'area' | 'review' | 'complete'

export interface QuestionnaireState {
  responses: Map<string, CapabilityResponse>
  currentAreaIndex: number
  step: QuestionnaireStep
}

export interface CapabilityUIState {
  capabilityId: string
  current: MaturityLevel | null
  target: MaturityLevel | null
}
