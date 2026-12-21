# Olympus AWS Architecture

## Status and scope

This is a **proposed reference deployment**, based on the AWS account-boundary and
numbered-flow visual style supplied with the documentation request. No AWS infrastructure
or deployment workflow is currently defined in the repository. The services below must
be provisioned and integrated before the diagram represents a live system.

## Architecture diagram

![Proposed Olympus AWS architecture](images/aws-architecture.svg)

## AWS services and responsibilities

| Service | Proposed responsibility | Status in this repository |
| --- | --- | --- |
| Amazon Route 53 | DNS for the dashboard domain. | Not provisioned |
| Amazon CloudFront | TLS, caching, and delivery of the static UI. | Not provisioned |
| Amazon S3 (web) | Private origin for the Vite `dist/` build. | Not provisioned |
| Amazon Cognito | User sign-in and token issuance. | Not integrated |
| Amazon API Gateway | Authenticated dashboard API entry point. | No API implemented |
| AWS Lambda | API handlers and small event-driven tasks. | Not implemented |
| Amazon S3 (data lake) | Raw and curated data zones, partitioned by date/region. | Not provisioned |
| AWS Step Functions | Orchestrate ingest, transform, quality-check, and publish stages. | Not implemented |
| AWS Glue | Catalog and transform source extracts for the medallion layers. | Not implemented |
| Amazon Redshift Serverless | Store the analytics star schema and serve aggregate queries. | Example SQL only |
| AWS IAM, KMS, and VPC | Least-privilege access, encryption, and private data access. | Not provisioned |
| Amazon CloudWatch | Central logs, metrics, alarms, and operational dashboards. | Not configured |
| AWS CloudFormation | Versioned infrastructure definition and repeatable environments. | No templates included |

The dashboard currently runs as a Vite/React client application, and SQL files are
standalone examples. The proposed data pipeline and API are future work, not current
runtime dependencies.

## Numbered architecture workflow

1. A user resolves the dashboard hostname through Route 53.
2. CloudFront serves the static frontend from a private S3 origin.
3. Cognito authenticates the user; the browser receives a short-lived access token.
4. Authorized requests go through API Gateway and are validated before Lambda execution.
5. Lambda reads dashboard aggregates from Redshift through the Redshift Data API; browser
   code never receives warehouse credentials.
6. Order, traffic, and warehouse extracts land in an S3 raw zone with encryption enabled.
7. An S3 event or scheduled trigger starts Step Functions; Glue validates and transforms
   data into Bronze, Silver, and Gold datasets in S3.
8. Curated data is loaded to Redshift Serverless. CloudWatch observes the API and data
   workflow; IAM, KMS, and VPC policies enforce access boundaries throughout.

## Data-layer mapping

| Medallion layer | Proposed AWS location | Example contents |
| --- | --- | --- |
| Bronze | S3 `raw/` prefix | Original order, web-event, and warehouse exports. |
| Silver | S3 `silver/` prefix | Validated, deduplicated, normalized records. |
| Gold | S3 `gold/` prefix and Redshift | Business-ready facts, dimensions, and aggregates. |

Partition by commonly filtered dimensions such as ingestion date and region. Apply
retention and lifecycle rules to raw data based on business and regulatory requirements.

## Deployment workflow

The current repository supports frontend build and local preview, but has no AWS
deployment automation. A production workflow should be implemented as follows:

```mermaid
flowchart LR
  A[Pull request] --> B[CI: npm ci]
  B --> C[Lint and tests]
  C --> D[Build static frontend]
  D --> E[Review and approve]
  E --> F[CloudFormation deploy]
  F --> G[Upload dist to private S3]
  G --> H[Invalidate CloudFront]
  H --> I[Smoke checks and CloudWatch alarms]
  F --> J[Deploy API and data workflow]
  J --> I
```

1. Run lint, tests, and `npm run build` in CI.
2. Deploy or update infrastructure using reviewed CloudFormation templates.
3. Publish `dist/` to a private S3 bucket and invalidate CloudFront paths.
4. Deploy API Lambda functions and Step Functions/Glue definitions after the frontend
   contract and SQL integration are implemented.
5. Run smoke checks against the deployed URL and API; monitor CloudWatch alarms.
6. Roll back by restoring the prior frontend artifact and infrastructure version.

Example frontend publish commands, after the bucket and distribution exist:

```bash
npm ci
npm run build
aws s3 sync dist/ "s3://${OLYMPUS_WEB_BUCKET}/" --delete
aws cloudfront create-invalidation \
  --distribution-id "${OLYMPUS_CLOUDFRONT_DISTRIBUTION_ID}" \
  --paths "/*"
```

Use a CI role with narrowly scoped permissions rather than long-lived access keys.

## Security and operations

- Keep the S3 website origin private; use CloudFront Origin Access Control.
- Require HTTPS and validate Cognito tokens at the API boundary.
- Use a separate least-privilege IAM role for each Lambda and deployment workflow.
- Encrypt S3 and Redshift data at rest with KMS; use TLS in transit.
- Keep Redshift private in a VPC and grant access only to approved compute roles.
- Avoid placing API keys or database credentials in Vite environment variables; frontend
  build-time variables can be exposed to users.
- Centralize logs and alarms in CloudWatch; redact personal data and secrets.
- Add data-quality checks, retries, dead-letter handling, and idempotent loads to the
  Step Functions workflow before production use.
