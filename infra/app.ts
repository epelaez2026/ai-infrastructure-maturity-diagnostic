import * as cdk from 'aws-cdk-lib'
import { LeadCaptureStack } from './lib/lead-capture-stack'

const app = new cdk.App()

// Environment configuration from context or environment variables
const environment = process.env.ENVIRONMENT || 'dev'
const salesEmail = process.env.SALES_EMAIL || 'sales@example.com'
const emailFromAddress = process.env.EMAIL_FROM || 'noreply@diagnostic.example.com'

new LeadCaptureStack(app, `LeadCaptureStack-${environment}`, {
  environment: environment as 'dev' | 'staging' | 'prod',
  salesEmail,
  emailFromAddress,
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1'
  },
  stackName: `ai-diagnostic-lead-capture-${environment}`
})

app.synth()
