export interface LeadSubmission {
  name: string
  company: string
  position: string
  businessEmail: string
  timestamp?: string
}

export interface LeadApiResponse {
  success: boolean
  message: string
  leadId?: string
  error?: string
}
