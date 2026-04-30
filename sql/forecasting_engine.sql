-- ENGINE 1: LOGISTICS FORECASTING (Burn Rate)
-- Calculate 7-Day Rolling Burn Rate per SKU per warehouse to predict stockout.

CREATE OR REPLACE VIEW gold_inventory_stock_forecast AS 
WITH daily_agg AS (
    -- Aggregating sales to daily level per SKU/Warehouse
    SELECT 
        fs.product_key, 
        fs.warehouse_key, 
        fs.transaction_date,
        SUM(fs.quantity) as total_units_sold
    FROM fact_sales fs
    WHERE fs.transaction_date >= CURRENT_DATE - INTERVAL '90 days'
    GROUP BY 1, 2, 3
),
rolling_burn AS (
    -- Calculating 7-Day Rolling Average with Window Functions
    SELECT 
        da.*,
        AVG(da.total_units_sold) OVER(
            PARTITION BY da.product_key, da.warehouse_key 
            ORDER BY da.transaction_date 
            ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
        ) as burn_rate_7d
    FROM daily_agg da
),
current_inventory AS (
    -- Fetching the latest inventory snapshot
    SELECT DISTINCT ON (product_key, warehouse_key)
        product_key,
        warehouse_key,
        on_hand_quantity
    FROM fact_inventory_logs
    ORDER BY product_key, warehouse_key, snapshot_date DESC
)
SELECT 
    p.sku,
    p.product_name,
    w.warehouse_name,
    inv.on_hand_quantity as stock_on_hand,
    rb.burn_rate_7d,
    p.lead_time_days,
    -- Prediction: Stock / Burn Rate = Days Remaining
    CASE 
        WHEN rb.burn_rate_7d > 0 THEN (inv.on_hand_quantity / rb.burn_rate_7d)::INT 
        ELSE 999 
    END as days_until_stockout,
    (CURRENT_DATE + (CASE WHEN rb.burn_rate_7d > 0 THEN (inv.on_hand_quantity / rb.burn_rate_7d)::INT ELSE 999 END * INTERVAL '1 day'))::DATE as predicted_stockout_date
FROM rolling_burn rb
JOIN current_inventory inv ON rb.product_key = inv.product_key AND rb.warehouse_key = inv.warehouse_key
JOIN dim_products p ON rb.product_key = p.product_key
JOIN dim_warehouses w ON rb.warehouse_key = w.warehouse_key
WHERE rb.transaction_date = (SELECT MAX(transaction_date) FROM daily_agg);
