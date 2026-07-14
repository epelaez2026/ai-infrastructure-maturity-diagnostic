import React, { useState } from 'react'
import { submitLead } from '@/services/leadApi'
import type { LeadSubmission } from '@/types/lead'

interface FormData {
  name: string
  company: string
  position: string
  businessEmail: string
}

interface FormErrors {
  [key: string]: string
}

type SubmissionState = 'idle' | 'loading' | 'success' | 'error'

export const LeadCaptureForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    company: '',
    position: '',
    businessEmail: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [state, setState] = useState<SubmissionState>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Company is required'
    }

    if (!formData.position.trim()) {
      newErrors.position = 'Position is required'
    }

    if (!formData.businessEmail.trim()) {
      newErrors.businessEmail = 'Business email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      newErrors.businessEmail = 'Please enter a valid email address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setState('loading')
    setErrorMessage('')

    try {
      const result = await submitLead(formData as LeadSubmission)

      if (result.success) {
        setState('success')
        setFormData({
          name: '',
          company: '',
          position: '',
          businessEmail: ''
        })
      } else {
        setState('error')
        setErrorMessage(result.message || 'Failed to submit form. Please try again.')
      }
    } catch (error) {
      setState('error')
      setErrorMessage('An unexpected error occurred. Please try again.')
      console.error('Form submission error:', error)
    }
  }

  if (state === 'success') {
    return (
      <div className="lead-capture-success">
        <div className="success-icon">✓</div>
        <h3>Thank You!</h3>
        <p>Your request has been submitted successfully. A DXC executive will contact you shortly to schedule your 60-minute briefing.</p>
      </div>
    )
  }

  return (
    <div className="lead-capture-form-container">
      <div className="lead-capture-header">
        <h2>Ready for the Full Picture?</h2>
        <p>
          Request a 60-minute executive briefing with DXC to dive deeper into your AI infrastructure maturity,
          validate these results, and explore a roadmap for transformation.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="lead-capture-form">
        {state === 'error' && (
          <div className="form-error">
            <p>{errorMessage}</p>
          </div>
        )}

        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., Jane Doe"
            disabled={state === 'loading'}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && (
            <span id="name-error" className="field-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="company">Company *</label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="e.g., Acme Corporation"
            disabled={state === 'loading'}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? 'company-error' : undefined}
          />
          {errors.company && (
            <span id="company-error" className="field-error">
              {errors.company}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="position">Position *</label>
          <input
            type="text"
            id="position"
            name="position"
            value={formData.position}
            onChange={handleChange}
            placeholder="e.g., Chief Technology Officer"
            disabled={state === 'loading'}
            aria-invalid={!!errors.position}
            aria-describedby={errors.position ? 'position-error' : undefined}
          />
          {errors.position && (
            <span id="position-error" className="field-error">
              {errors.position}
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="businessEmail">Business Email *</label>
          <input
            type="email"
            id="businessEmail"
            name="businessEmail"
            value={formData.businessEmail}
            onChange={handleChange}
            placeholder="jane.doe@acme.com"
            disabled={state === 'loading'}
            aria-invalid={!!errors.businessEmail}
            aria-describedby={errors.businessEmail ? 'businessEmail-error' : undefined}
          />
          {errors.businessEmail && (
            <span id="businessEmail-error" className="field-error">
              {errors.businessEmail}
            </span>
          )}
        </div>

        <button type="submit" className="button button-primary" disabled={state === 'loading'}>
          {state === 'loading' ? 'Submitting...' : 'Request Executive Briefing'}
        </button>

        <p className="form-privacy-note">
          We respect your privacy. Your information will be used only to contact you about your DXC engagement.
        </p>
      </form>
    </div>
  )
}

export default LeadCaptureForm
