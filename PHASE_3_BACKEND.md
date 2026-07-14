# Phase 3: Backend Implementation — Lead Capture

This document describes the template implementation for Phase 3 (thin backend).

## Overview

The lead-capture backend consists of:

1. **Frontend types** (`src/types/lead.ts`) — TypeScript interfaces for lead data
2. **Lead API service** (`src/services/leadApi.ts`) — Frontend client with mock mode support
3. **Lambda function** (`backend/lead-capture-lambda.ts`) — Serverless lead handler
4. **AWS CDK infrastructure** (`infra/lib/lead-capture-stack.ts`) — IaC for DynamoDB, API Gateway, SES

## Quick Start (Development with Mock API)

### 1. Enable mock mode

```bash
cp .env.example .env.local
# Edit .env.local:
VITE_MOCK_API=true
VITE_LEAD_API_ENDPOINT=
```

### 2. Start the dev server

```bash
npm run dev
```

The frontend will use `submitLeadMock()` which simulates a 500ms API call and logs to the console.

## Deployment to AWS

### Prerequisites

- AWS CLI configured with credentials
- Node.js 20+
- AWS account and permissions to create Lambda, DynamoDB, API Gateway, SES resources

### Environment Setup

```bash
# 1. Configure AWS credentials
aws configure

# 2. Set environment variables for CDK deployment
export ENVIRONMENT=dev
export SALES_EMAIL=your-sales-team@dxc.com
export EMAIL_FROM=noreply@diagnostic.dxc.com
export CDK_DEFAULT_ACCOUNT=123456789012
export CDK_DEFAULT_REGION=us-east-1

# 3. Install infrastructure dependencies
cd infra
npm install
cd ..
```

### Deploy the Stack

```bash
cd infra

# Synthesize (review generated CloudFormation)
npm run cdk:synth

# Diff (see what changes will be made)
npm run cdk:diff

# Deploy to dev environment
npm run cdk:deploy:dev

# Deploy to staging
npm run cdk:deploy:staging

# Deploy to prod (requires manual approval)
npm run cdk:deploy:prod
```

After deployment, CDK will output the **API endpoint URL**. Copy it to your `.env.local`:

```
VITE_LEAD_API_ENDPOINT=https://xxxxxxx.execute-api.us-east-1.amazonaws.com/dev/leads
```

### Enable Real API in Frontend

```bash
# .env.local
VITE_MOCK_API=false
VITE_LEAD_API_ENDPOINT=https://xxxxxxx.execute-api.us-east-1.amazonaws.com/dev/leads
```

## Collected Data (Minimal)

The lead form collects:

- **name** — Full name (required)
- **company** — Organization name (required)
- **position** — Job title (required)
- **businessEmail** — Work email (required, validated)

All submissions are stored in DynamoDB with:
- Auto-generated `leadId` (UUID)
- `timestamp` (ISO 8601)
- **TTL set to 90 days** — leads automatically expire and are deleted

## Notifications

When a lead is submitted:
1. Data is saved to DynamoDB
2. SES sends an email to `SALES_EMAIL` with lead details (name, company, position, email, timestamp)
3. If email fails, the lead is still saved (non-blocking)

## API Endpoint

### POST /leads

**Request:**

```json
{
  "name": "Jane Doe",
  "company": "Acme Corp",
  "position": "CTO",
  "businessEmail": "jane.doe@acme.com"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Lead submitted successfully",
  "leadId": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Validation Error (400):**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Name is required", "Company is required"]
}
```

**Server Error (500):**

```json
{
  "success": false,
  "message": "Internal server error"
}
```

## Frontend Integration

The form component should:

1. Collect the four fields
2. Call `submitLead(lead)` from `src/services/leadApi.ts`
3. Handle success: show confirmation, optionally clear form
4. Handle error: display `error.message` to user

Example:

```typescript
import { submitLead } from '@/services/leadApi'
import { LeadSubmission } from '@/types/lead'

async function handleSubmit(lead: LeadSubmission) {
  const result = await submitLead(lead)
  if (result.success) {
    console.log('Lead submitted:', result.leadId)
    // Show success message
  } else {
    console.error('Submission failed:', result.message)
    // Show error message
  }
}
```

## Configuration & Secrets

**Never commit** `.env.local` or AWS credentials. Use:

- `.env.example` — Template with placeholder values
- Environment variables — For CI/CD and local overrides
- AWS IAM roles — For Lambda permissions (no hardcoded credentials)

## Next Steps

- [ ] Design and implement the lead-capture form UI (Phase 2 continuation or Phase 3 UI work)
- [ ] Test the mock API in browser (dev mode)
- [ ] Deploy to AWS (dev environment first)
- [ ] Test the real API endpoint
- [ ] Set up SES email verification (AWS requirement before sending)
- [ ] Configure DXC email aliases and retention policy
- [ ] Move to Phase 4 (deployment hardening and handoff documentation)

## Troubleshooting

### Lambda deployment fails: "Cannot find module '@aws-sdk'"

The Lambda is bundled with AWS SDK v3. Ensure `infra/package.json` dependencies match the Lambda's imports.

### SES "Email address not verified"

AWS SES in sandbox mode requires sender and recipient email verification. Visit **AWS SES Console → Email Addresses** and verify `EMAIL_FROM` and `SALES_EMAIL`.

To exit sandbox mode, submit a production request to AWS.

### DynamoDB: "User is not authorized to perform: dynamodb:PutItem"

The Lambda role doesn't have DynamoDB write permissions. Check the IAM policy in `lead-capture-stack.ts` — `grantWriteData()` should have been applied.

### CORS errors in browser

Check that API Gateway has `defaultCorsPreflightOptions` enabled in the stack. The template includes it by default.

## References

- [AWS CDK Documentation](https://docs.aws.amazon.com/cdk/)
- [Lambda NodeJS runtime](https://docs.aws.amazon.com/lambda/latest/dg/lambda-nodejs.html)
- [DynamoDB pricing & capacity](https://aws.amazon.com/dynamodb/pricing/)
- [SES quotas & sending limits](https://docs.aws.amazon.com/ses/latest/dg/quotas.html)
