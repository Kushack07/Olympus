# Project Olympus

**Enterprise E-Commerce Intelligence & Medallion Data Platform on AWS**

> **Status:** This repository contains a React dashboard prototype, SQL examples, and a
> proposed AWS reference architecture. It does not provision or connect to the AWS
> services shown below, and the SQL examples have not been validated against a live
> warehouse. Treat benchmark and impact numbers as illustrative claims, not verified
> production results.

Project Olympus demonstrates an **Bronze → Silver → Gold** Medallion Architecture,
Star Schema concepts, SQL analytics examples, and an interactive React dashboard.

## Proposed AWS Architecture

![Project Olympus AWS Architecture](docs/images/aws-architecture.svg)

The diagram is a target/reference design, not a deployed system. The repository has no
AWS infrastructure-as-code or live Glue, S3, Redshift, CloudWatch, IAM, or CloudTrail
integration. See [docs/aws-architecture.md](docs/aws-architecture.md) for the proposed
data flow and current implementation limits.

### Architecture Flow

| Step | Flow | Description |
| --- | --- | --- |
| **1** | Data Sources → Amazon S3 (Bronze) | Proposed ingestion of order, web-traffic, and inventory data as Parquet. No ingestion job or sample dataset is included. |
| **2** | Amazon S3 (Bronze) → AWS Glue ETL | Proposed cleansing and masking step; no Glue job or HMAC key management is implemented. |
| **3** | AWS Glue ETL → Amazon Redshift | Proposed warehouse load; no Redshift cluster or load pipeline is provisioned. |
| **4** | Amazon Redshift → Amazon S3 (Gold) | Proposed curated aggregate publishing; no export or materialization job is included. |
| **5** | Medallion Warehouse → Amazon CloudWatch | Proposed monitoring; no CloudWatch metrics, alarms, or pipeline logs are configured. |
| **6** | AWS IAM (RBAC) → Medallion Warehouse | Proposed role model only; IAM policies and warehouse roles are not provisioned. |
| **7** | AWS account → AWS CloudTrail | Proposed AWS API/control-plane audit events. Redshift SQL audit logging is a separate feature and is not configured here. |
| **8** | Medallion Warehouse → `incident_log` | SQL example defines an incident table and procedure; it is not scheduled or connected to alerts. |
| **9** | SQL examples → Medallion Warehouse | SQL files describe example schema and analytics logic; they are not deployed by the app. |
| **10** | Amazon S3 (Gold) → Olympus Dashboard | Conceptual serving flow; the current dashboard does not query S3 or a warehouse. |

## Core Analytics Engines

| Engine | File | Output Object | Methodology |
| --- | --- | --- | --- |
| **Logistics Forecaster** | [`sql/forecasting_engine.sql`](sql/forecasting_engine.sql) | `gold_inventory_stock_forecast` | 7-day rolling sales burn rate per SKU/warehouse using SQL window functions (`ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`) to estimate `days_until_stockout` and `predicted_stockout_date`. |
| **Customer Attribution** | [`sql/attribution_engine.sql`](sql/attribution_engine.sql) | `gold_customer_attribution` | First-touch channel attribution via `FIRST_VALUE(utm_source)` joined with customer lifetime value (`fact_sales`) to compute channel ROI score. |
| **Health & Anomaly Monitor** | [`sql/anomaly_detection.sql`](sql/anomaly_detection.sql) | `incident_log` + `monitor_sales_health()` | PL/pgSQL stored procedure comparing current-hour sales against a 30-day rolling hourly mean minus 3 standard deviations (`mean - 3 * stddev`). |

## Star Schema Data Model

Example schema in [`sql/architecture.sql`](sql/architecture.sql), written in a
PostgreSQL-oriented dialect and not verified for Amazon Redshift:

### Fact Tables (Partitioned)
- **`fact_sales`** — Partitioned by `RANGE (transaction_date, region)` with generated `total_revenue` (`quantity * unit_price`), tax, shipping, and foreign keys to customer, product, and warehouse dimensions.
- **`fact_inventory_logs`** — Partitioned by `RANGE (snapshot_date)` tracking `on_hand_quantity`, `reserved_quantity`, and `in_transit_quantity`.
- **`fact_web_traffic`** — Referenced by `gold_customer_attribution`, but its table
  definition is not present in the checked-in schema.

### Dimension Tables
- **`dim_customers`** — Customer profile, registration timestamp, region, and tier (`Gold`, `Silver`, `Bronze`).
- **`dim_products`** — **SCD Type 2** dimension with `effective_start_date`, `effective_end_date`, `is_current`, SKU, cost price, and `lead_time_days`.
- **`dim_warehouses`** — Warehouse location metadata and square footage capacity.

### Indexes
- `idx_sales_date` on `fact_sales(transaction_date)`
- `idx_sales_product` on `fact_sales(product_key)`
- `idx_inv_product_date` on `fact_inventory_logs(product_key, snapshot_date)`

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite 6, Tailwind CSS v4, Motion, Lucide Icons |
| Data Lake | Proposed Amazon S3 layers (not provisioned) |
| ETL & Transformation | Proposed AWS Glue; no ETL job is included |
| Data Warehouse | PostgreSQL-oriented SQL examples; no database is configured |
| Analytics Logic | SQL window functions, CTEs, and PL/pgSQL examples |
| Security & Governance | Proposed IAM RBAC and CloudTrail; not configured |
| Monitoring | SQL `incident_log` example; no CloudWatch alerts are configured |

## Reported Benchmarks & Impact (Unverified)

The figures below are illustrative claims from project materials. This repository does
not include benchmark scripts, datasets, experiment methodology, or production evidence
to reproduce or independently verify them.

| Metric | Result |
| --- | --- |
| Partition pruning scan reduction | 65% lower data scan volume |
| Gold layer dashboard latency | Reduced from 18s to 400ms |
| 100M-row query latency | Reduced from 12.4m to 0.4m (31× gain) |
| Range-scan index clustering | 4× performance improvement |
| Stockout forecasting accuracy | 92% |
| Overstock holding cost reduction | 22% |
| Marketing CAC improvement | 18% |

## Project Structure

```text
Olympus/
├── docs/
│   ├── AMAZON_6_PAGER.md           # Executive summary & business case
│   ├── README.template.md          # Reusable product README template
│   ├── aws-architecture.md         # Detailed AWS architecture documentation
│   └── images/
│       ├── aws-architecture.svg    # Vector AWS architecture diagram
│       └── aws-architecture.png    # High-resolution 2× PNG diagram
├── sql/
│   ├── architecture.sql            # Star Schema DDL & partitioning indexes
│   ├── forecasting_engine.sql      # 7-day rolling burn-rate forecast view
│   ├── attribution_engine.sql      # First-touch LTV attribution view
│   └── anomaly_detection.sql       # incident_log table & 3-sigma procedure
├── src/
│   ├── App.tsx                     # Interactive Olympus executive dashboard
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Setup

```bash
git clone https://github.com/Kushack07/Olympus.git
cd Olympus
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Scripts

```bash
npm run dev       # Start Vite dev server on port 3000
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build locally
npm run lint      # Type-check with tsc --noEmit
npm run clean     # Remove dist/
```

## Environment Variables

The repository includes `.env.example` placeholders for possible AI and service
integrations, but the current dashboard does not read them. No API keys or AWS
credentials are needed to run the frontend locally. Do not add real credentials to the
repository or expose server-side secrets in a Vite client bundle.

## Running the SQL Engines

These are examples, not a tested end-to-end database deployment. They are written in a
PostgreSQL-oriented dialect and have not been validated against Amazon Redshift. No
database credentials, source data, or provisioning scripts are included. In particular,
`attribution_engine.sql` references `fact_web_traffic`, which is not defined in the
checked-in schema. Review and adapt the DDL and data inputs before running anything:

```bash
psql "$DATABASE_URL" -f sql/architecture.sql
psql "$DATABASE_URL" -f sql/forecasting_engine.sql
psql "$DATABASE_URL" -f sql/attribution_engine.sql
psql "$DATABASE_URL" -f sql/anomaly_detection.sql
```

Trigger an on-demand 3-sigma sales health check:

```sql
CALL monitor_sales_health();
SELECT * FROM incident_log ORDER BY detected_at DESC;
```

## Documentation

- [Executive 6-Pager](docs/AMAZON_6_PAGER.md) — Business problem, ROI metrics, and rollout strategy.
- [AWS Architecture Reference](docs/aws-architecture.md) — Service roles, governance model, and data flow.
- [Reusable README Template](docs/README.template.md) — Starting point for documenting related projects.
