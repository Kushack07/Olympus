-- PROJECT OLYMPUS: CORE ARCHITECTURE
-- Target: Amazon Redshift / PostgreSQL
-- Design: Star Schema (Type 2 SCD for Dimensions)

-- 1. Dimension Tables
CREATE TABLE dim_customers (
    customer_key SERIAL PRIMARY KEY,
    customer_id UUID UNIQUE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(255),
    registration_date TIMESTAMP,
    region VARCHAR(50),
    customer_segment VARCHAR(20) -- Gold, Silver, Bronze
);

CREATE TABLE dim_products (
    product_key SERIAL PRIMARY KEY,
    product_id UUID,
    sku VARCHAR(50),
    product_name VARCHAR(255),
    category VARCHAR(100),
    brand VARCHAR(100),
    cost_price DECIMAL(18,2),
    lead_time_days INT,
    -- SCD Type 2 Fields
    effective_start_date DATE,
    effective_end_date DATE,
    is_current BOOLEAN
);

CREATE TABLE dim_warehouses (
    warehouse_key SERIAL PRIMARY KEY,
    warehouse_id VARCHAR(10),
    warehouse_name VARCHAR(100),
    location_city VARCHAR(100),
    location_state VARCHAR(50),
    capacity_sqft INT
);

-- 2. Fact Tables (Partitioned)
CREATE TABLE fact_sales (
    order_id UUID,
    customer_key INT REFERENCES dim_customers(customer_key),
    product_key INT REFERENCES dim_products(product_key),
    warehouse_key INT REFERENCES dim_warehouses(warehouse_key),
    transaction_date DATE NOT NULL,
    region VARCHAR(50) NOT NULL,
    quantity INT,
    unit_price DECIMAL(18,2),
    total_revenue DECIMAL(18,2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
    tax_amount DECIMAL(18,2),
    shipping_cost DECIMAL(18,2)
) PARTITION BY RANGE (transaction_date, region);

CREATE TABLE fact_inventory_logs (
    log_id BIGSERIAL,
    product_key INT REFERENCES dim_products(product_key),
    warehouse_key INT REFERENCES dim_warehouses(warehouse_key),
    snapshot_date DATE,
    on_hand_quantity INT,
    reserved_quantity INT,
    in_transit_quantity INT
) PARTITION BY RANGE (snapshot_date);

-- 3. Optimization Indexes
CREATE INDEX idx_sales_date ON fact_sales(transaction_date);
CREATE INDEX idx_sales_product ON fact_sales(product_key);
CREATE INDEX idx_inv_product_date ON fact_inventory_logs(product_key, snapshot_date);
