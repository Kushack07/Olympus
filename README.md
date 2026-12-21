# Project Olympus

**E-commerce analytics dashboard and SQL reference architecture**

> **Project status:** Olympus currently contains a Vite/React dashboard and example
> analytics SQL. The AWS design below is a proposed deployment architecture; this
> repository does not yet provision or connect to those AWS services.

## Project overview

Olympus demonstrates how e-commerce operations data can be organized for inventory
forecasting, customer attribution, and anomaly detection. Its SQL examples describe a
star-schema warehouse and a Bronze/Silver/Gold data flow; the web application is a
dashboard prototype for presenting operational insights.

## Features

- React dashboard for executive KPIs, architecture, analytics engines, performance,
  governance, and technical documentation.
- SQL examples for warehouse schema, inventory forecasting, customer attribution, and
  anomaly detection.
- Reusable AWS architecture and README documentation for adapting the project pattern.

## Tech stack

| Area | Technology |
| --- | --- |
| Dashboard | React 19, TypeScript, Vite 6 |
| Styling and interaction | Tailwind CSS 4, Motion, Lucide |
| Analytics examples | SQL; the schema describes a Redshift/PostgreSQL-style warehouse |
| AWS deployment | Proposed only; see [AWS architecture](docs/aws-architecture.md) |

## System architecture

The current dashboard runs as a client-side Vite application. The SQL files are
standalone examples and are not wired to an API or live warehouse.

### AWS architecture (proposed)

The following reference design adapts the AWS account-boundary and numbered-flow style
of the supplied diagram to Olympus. It is not a claim that these resources are deployed.

![Proposed Olympus AWS architecture](docs/images/aws-architecture.svg)

See [AWS services, workflow, and deployment notes](docs/aws-architecture.md) for
service responsibilities and implementation status.

### Architecture workflow

1. A user opens the dashboard through Route 53 and CloudFront; CloudFront serves the
   static build from a private S3 origin.
2. Amazon Cognito can provide user sign-in. The browser sends authorized requests to
   API Gateway; the current repository does not implement these routes.
3. API Gateway invokes Lambda handlers, which read curated analytics from Redshift
   using the Redshift Data API.
4. Source exports land in an S3 raw zone. Step Functions coordinates AWS Glue
   transformations and data-quality steps across the Bronze, Silver, and Gold zones.
5. Curated tables feed Redshift Serverless and the proposed dashboard API.
6. CloudWatch collects logs, metrics, and alarms. IAM, KMS, and VPC controls apply
   across the account.

## Project directory

```text
.
├── docs/
│   ├── AMAZON_6_PAGER.md
│   ├── README.template.md
│   ├── aws-architecture.md
│   └── images/
│       └── aws-architecture.svg
├── sql/
│   ├── architecture.sql
│   ├── anomaly_detection.sql
│   ├── attribution_engine.sql
│   └── forecasting_engine.sql
├── src/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
└── vite.config.ts
```

## Prerequisites

- Node.js 20 LTS (Node.js 18.0 or newer is required by Vite 6).
- npm.
- A compatible SQL warehouse only if you intend to adapt and run the SQL examples.

## Installation and local setup

```bash
git clone https://github.com/Kushack07/Olympus.git
cd Olympus
npm install
npm run dev
```

Vite prints the local URL when the development server starts. To create and preview a
production build:

```bash
npm run build
npm run preview
```

The dashboard can be run locally without AWS credentials. The SQL examples are not
executed by the web application.

## Environment variables

The project includes a broad `.env.example` for optional integrations, but the current
dashboard source does not read these settings. Do not put production credentials in a
browser bundle or commit a populated `.env` file.

| Variable | Required now | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | No | Optional AI Studio/Gemini integration placeholder. Not required by the current dashboard. |
| Provider, OAuth, storage, and monitoring keys | No | Future integration placeholders documented in `.env.example`; not wired into the current app. |

For any future production AI or third-party integration, keep secret keys in a
server-side service such as Lambda and expose only a narrowly scoped API to the browser.

## API and data documentation

There is no application API server or published HTTP endpoint in this repository.
`src/App.tsx` is a client-side dashboard, and the SQL files are examples rather than
an active data pipeline. The proposed API Gateway and Lambda interfaces must be defined
before connecting the UI to live data.

| SQL file | Purpose |
| --- | --- |
| `sql/architecture.sql` | Example dimensions and fact tables for a star schema. |
| `sql/forecasting_engine.sql` | Inventory burn-rate and stockout analysis. |
| `sql/attribution_engine.sql` | Customer acquisition attribution analysis. |
| `sql/anomaly_detection.sql` | Sales anomaly detection example. |

Review the SQL dialect and adapt partitioning, generated columns, and data types for
your target warehouse before execution.

## Deployment

### Current application

The supported build output is `dist/`. No AWS infrastructure-as-code or deployment
workflow is currently included in this repository.

### Proposed static-site release

After provisioning a private S3 origin and CloudFront distribution, build and publish
the frontend with an AWS identity limited to the required bucket and distribution:

```bash
npm ci
npm run build
aws s3 sync dist/ "s3://${OLYMPUS_WEB_BUCKET}/" --delete
aws cloudfront create-invalidation \
  --distribution-id "${OLYMPUS_CLOUDFRONT_DISTRIBUTION_ID}" \
  --paths "/*"
```

The bucket and distribution must exist before running these commands. The data pipeline,
API, IAM policies, networking, and monitoring still require deployment templates; see
the [deployment workflow](docs/aws-architecture.md#deployment-workflow).

## Security considerations

- Keep S3 origins private and serve the frontend through CloudFront.
- Do not embed API keys, database credentials, or privileged tokens in frontend code.
- Use Cognito-issued tokens and validate authorization in the API, not only in the UI.
- Give Lambda and deployment roles least-privilege IAM policies; encrypt data with KMS.
- Place database access behind private network controls and avoid public Redshift access.
- Enable CloudWatch logging/alarms and redact personal or credential data from logs.

## Contributing

1. Create a focused branch from `main`.
2. Keep SQL changes compatible with the documented warehouse target and explain any
   dialect-specific behavior.
3. Run `npm run lint` and `npm run build` for frontend changes.
4. Update this README or the reusable template when setup, architecture, or deployment
   behavior changes.
5. Open a pull request describing the change and its validation.

## License

No root `LICENSE` file is currently present. Confirm and add the intended project license
before redistributing this repository.

## Reusable documentation

Use [`docs/README.template.md`](docs/README.template.md) as a starting point for
consistent README documentation across related projects.
