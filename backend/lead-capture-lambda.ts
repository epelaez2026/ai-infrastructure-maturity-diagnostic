import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context
} from 'aws-lambda'
import {
  DynamoDBClient,
  PutItemCommand
} from '@aws-sdk/client-dynamodb'
import { SESClient, SendEmailCommand } from '@aws-sdk/client-ses'
import { v4 as uuidv4 } from 'uuid'

const dynamoClient = new DynamoDBClient({ region: process.env.AWS_REGION })
const sesClient = new SESClient({ region: process.env.AWS_REGION })

interface LeadPayload {
  name: string
  company: string
  position: string
  businessEmail: string
  timestamp?: string
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

function validateLead(body: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!body || typeof body !== 'object') {
    return { valid: false, errors: ['Invalid request body'] }
  }

  const lead = body as Record<string, unknown>

  if (!lead.name || typeof lead.name !== 'string' || lead.name.trim() === '') {
    errors.push('Name is required')
  }

  if (!lead.company || typeof lead.company !== 'string' || lead.company.trim() === '') {
    errors.push('Company is required')
  }

  if (!lead.position || typeof lead.position !== 'string' || lead.position.trim() === '') {
    errors.push('Position is required')
  }

  if (!lead.businessEmail || typeof lead.businessEmail !== 'string' || lead.businessEmail.trim() === '') {
    errors.push('Business email is required')
  } else if (!isValidEmail(lead.businessEmail)) {
    errors.push('Invalid email format')
  }

  return { valid: errors.length === 0, errors }
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

async function saveLead(leadId: string, lead: LeadPayload): Promise<void> {
  const timestamp = lead.timestamp || new Date().toISOString()

  const command = new PutItemCommand({
    TableName: process.env.LEADS_TABLE_NAME || 'ai-diagnostic-leads',
    Item: {
      leadId: { S: leadId },
      name: { S: lead.name },
      company: { S: lead.company },
      position: { S: lead.position },
      businessEmail: { S: lead.businessEmail },
      timestamp: { S: timestamp },
      ttl: { N: String(Math.floor(Date.now() / 1000) + 7776000) } // 90 days TTL
    }
  })

  await dynamoClient.send(command)
}

async function notifyLeadTeam(lead: LeadPayload, leadId: string): Promise<void> {
  const saleEmail = process.env.SALES_EMAIL || 'sales@dxc.com'
  const appName = 'AI Infrastructure Maturity Diagnostic'

  const emailCommand = new SendEmailCommand({
    Source: process.env.EMAIL_FROM || 'noreply@diagnostic.dxc.com',
    Destination: {
      ToAddresses: [saleEmail]
    },
    Message: {
      Subject: {
        Data: `New Lead: ${lead.name} from ${lead.company}`
      },
      Body: {
        Text: {
          Data: `
New lead submission from ${appName}

Lead ID: ${leadId}
Name: ${lead.name}
Company: ${lead.company}
Position: ${lead.position}
Email: ${lead.businessEmail}
Submitted: ${lead.timestamp || new Date().toISOString()}

---
This is an automated notification. Do not reply to this email.
          `.trim()
        },
        Html: {
          Data: `
<h2>New Lead Submission</h2>
<p>From: <strong>${appName}</strong></p>
<table style="border-collapse: collapse; margin: 20px 0;">
  <tr>
    <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Lead ID</td>
    <td style="padding: 8px; border: 1px solid #ddd;">${leadId}</td>
  </tr>
  <tr>
    <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Name</td>
    <td style="padding: 8px; border: 1px solid #ddd;">${lead.name}</td>
  </tr>
  <tr>
    <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Company</td>
    <td style="padding: 8px; border: 1px solid #ddd;">${lead.company}</td>
  </tr>
  <tr>
    <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Position</td>
    <td style="padding: 8px; border: 1px solid #ddd;">${lead.position}</td>
  </tr>
  <tr>
    <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Email</td>
    <td style="padding: 8px; border: 1px solid #ddd;"><a href="mailto:${lead.businessEmail}">${lead.businessEmail}</a></td>
  </tr>
  <tr>
    <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Submitted</td>
    <td style="padding: 8px; border: 1px solid #ddd;">${lead.timestamp || new Date().toISOString()}</td>
  </tr>
</table>
          `.trim()
        }
      }
    }
  })

  await sesClient.send(emailCommand)
}

export async function handler(
  event: APIGatewayProxyEvent,
  _context: Context
): Promise<APIGatewayProxyResult> {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: CORS_HEADERS,
      body: ''
    }
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        success: false,
        message: 'Method not allowed'
      })
    }
  }

  try {
    let body: unknown
    try {
      body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body
    } catch {
      return {
        statusCode: 400,
        headers: CORS_HEADERS,
        body: JSON.stringify({
          success: false,
          message: 'Invalid JSON in request body'
        })
      }
    }

    const validation = validateLead(body)
    if (!validation.valid) {
      return {
        statusCode: 400,
        headers: CORS_HEADERS,
        body: JSON.stringify({
          success: false,
          message: 'Validation failed',
          errors: validation.errors
        })
      }
    }

    const lead = body as LeadPayload
    const leadId = uuidv4()

    // Save to DynamoDB
    await saveLead(leadId, lead)

    // Notify sales team
    try {
      await notifyLeadTeam(lead, leadId)
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError)
      // Don't fail the request if email fails, but log it
    }

    return {
      statusCode: 201,
      headers: {
        ...CORS_HEADERS,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: true,
        message: 'Lead submitted successfully',
        leadId
      })
    }
  } catch (error) {
    console.error('Lead capture error:', error)
    return {
      statusCode: 500,
      headers: CORS_HEADERS,
      body: JSON.stringify({
        success: false,
        message: 'Internal server error'
      })
    }
  }
}
