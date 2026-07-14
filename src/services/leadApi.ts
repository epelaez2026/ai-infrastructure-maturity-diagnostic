import { LeadSubmission, LeadApiResponse } from '@/types/lead'

const API_ENDPOINT = import.meta.env.VITE_LEAD_API_ENDPOINT || ''
const MOCK_MODE = import.meta.env.VITE_MOCK_API === 'true'

export async function submitLead(lead: LeadSubmission): Promise<LeadApiResponse> {
  if (MOCK_MODE) {
    return submitLeadMock(lead)
  }

  if (!API_ENDPOINT) {
    return {
      success: false,
      error: 'API endpoint not configured',
      message: 'Unable to submit lead: API endpoint missing'
    }
  }

  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...lead,
        timestamp: new Date().toISOString()
      })
    })

    if (!response.ok) {
      return {
        success: false,
        error: `HTTP ${response.status}`,
        message: 'Failed to submit lead. Please try again.'
      }
    }

    const data = await response.json() as LeadApiResponse
    return data
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return {
      success: false,
      error: message,
      message: 'Failed to submit lead. Please check your connection and try again.'
    }
  }
}

function submitLeadMock(lead: LeadSubmission): Promise<LeadApiResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock API: Lead submitted', lead)
      resolve({
        success: true,
        message: 'Lead submitted successfully (mock mode)',
        leadId: `mock-${Date.now()}`
      })
    }, 500)
  })
}
