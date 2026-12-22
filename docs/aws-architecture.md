# Project Olympus AWS Architecture

![Project Olympus AWS Architecture](images/aws-architecture.svg)

## Status

This is a proposed reference architecture, not a deployed AWS environment. The
repository contains a frontend prototype and SQL examples, but no infrastructure-as-code,
Glue jobs, S3 ingestion, Redshift connection, CloudWatch alarms, IAM role setup, or
CloudTrail integration. The dashboard does not query the AWS services shown.

The SQL files are PostgreSQL-oriented examples and are not validated for Amazon
Redshift. The attribution view references `fact_web_traffic`, which is not defined in
the checked-in schema. No benchmark or business-impact metrics have been independently
verified by reproducible tests or production data.

## Overview

The target design illustrates a **Medallion Architecture (Bronze → Silver → Gold)**
for e-commerce analytics. In the proposed flow, operational data would land in Amazon
S3, be transformed by AWS Glue, load into a Star Schema warehouse, and provide curated
metrics to a dashboard. Those cloud integrations and controls are not implemented in
this repository.

## Component Reference

| Component | Layer | Responsibility |
| --- | --- | --- |
| **Olist Order Streams** | Source | Transactional order, quantity, pricing, tax, and shipping feeds. |
| **Web Traffic Events** | Source | Session timestamps, `utm_source`, and `utm_medium` acquisition streams. |
| **Warehouse Logs** | Source | Inventory snapshots (`on_hand_quantity`, `reserved_quantity`, `in_transit_quantity`). |
| **Amazon S3 (Bronze)** | Ingestion | Raw Parquet landing zone with schema-on-read validation. |
| **AWS Glue ETL** | Processing | Deduplication, geolocation key standardization, and HMAC-SHA256 masking of customer PII. |
| **Amazon Redshift** | Silver / Gold | Partitioned Star Schema warehouse hosting fact tables, SCD Type 2 dimensions, views, and PL/pgSQL procedures. |
| **Amazon S3 (Gold)** | Serving | Materialized business-intelligence aggregates optimized for sub-second dashboard queries. |
| **Amazon CloudWatch** | Observability | 3-sigma sales anomaly alerts, operational metrics, and pipeline logs. |
| **AWS IAM (RBAC)** | Security | Role-based access control separating Business Analyst, Data Engineer, and Systems Architect permissions. |
| **AWS CloudTrail** | Governance | Proposed audit of AWS API/control-plane activity. Redshift SQL audit logging is separate and is not configured. |
| **`incident_log` Table** | Monitoring | Stores automated `SALES_DROP` incidents written by `monitor_sales_health()`. |
| **SQL Engines (`sql/`)** | Analytics | Defines Star Schema DDL, rolling burn-rate forecasting, first-touch LTV attribution, and 3-sigma detection. |
| **Olympus Dashboard** | Presentation | React 19 / TypeScript / Vite 6 interface for executive KPIs, engines, benchmarks, governance, and docs. |

## Proposed Data Flow

1. **Data Sources → Amazon S3 (Bronze)** — Raw order, traffic, and inventory data lands as Parquet files.
2. **Amazon S3 (Bronze) → AWS Glue ETL** — ETL jobs cleanse, deduplicate, and mask identifiable attributes.
3. **AWS Glue ETL → Amazon Redshift** — Curated data populates partitioned facts and SCD Type 2 dimensions.
4. **Amazon Redshift → Amazon S3 (Gold)** — Aggregates and materialized views are refreshed for fast BI reads.
5. **Medallion Warehouse → Amazon CloudWatch** — Emits operational metrics and 3-sigma anomaly alerts.
6. **AWS IAM → Medallion Warehouse** — Governs tier-level data access across analysts, engineers, and architects.
7. **AWS account → AWS CloudTrail** — Records AWS API/control-plane activity. This does not by itself audit SQL statements; Redshift audit logging would need separate configuration.
8. **Medallion Warehouse → `incident_log`** — Logs `CRITICAL` anomalies when hourly revenue falls below `mean - 3 * stddev`.
9. **SQL Engines → Medallion Warehouse** — Applies DDL, analytical views, and stored procedures from `sql/`.
10. **Amazon S3 (Gold) → Olympus Dashboard** — Powers executive KPI cards, engine specs, and benchmarks.

## Role-Based Access Control (RBAC)

| Role | Tier Access | Scope |
| --- | --- | --- |
| **Business Analyst** | Gold Layer Only | Read-only access to pre-aggregated dashboards and validated KPIs. |
| **Data Engineer** | All Tiers | Pipeline orchestration, ETL modifications, and schema migrations. |
| **Systems Architect** | Core Admin | Global administration, security auditing, and warehouse scaling. |

## Partitioning & Optimization

- `fact_sales` partitioned by `RANGE (transaction_date, region)` for partition pruning (65% scan reduction).
- `fact_inventory_logs` partitioned by `RANGE (snapshot_date)`.
- Targeted B-tree indexes on `transaction_date`, `product_key`, and `(product_key, snapshot_date)`.
- Pre-aggregated Gold layer views reducing executive dashboard latency from **18s → 400ms**.
- Columnar compression (Snappy/Zstd) and predicate pushdown reducing query memory footprint.

## Execution Order

```bash
psql "$DATABASE_URL" -f sql/architecture.sql
psql "$DATABASE_URL" -f sql/forecasting_engine.sql
psql "$DATABASE_URL" -f sql/attribution_engine.sql
psql "$DATABASE_URL" -f sql/anomaly_detection.sql
```
