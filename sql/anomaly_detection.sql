-- ENGINE 3: ANOMALY DETECTION & HEALTH MONITORING
-- Automates incident logging for sales drops.

-- Log table for system incidents
CREATE TABLE incident_log (
    incident_id SERIAL PRIMARY KEY,
    type VARCHAR(50), -- e.g., 'SALES_DROP', 'DB_LATENCY'
    description TEXT,
    severity VARCHAR(10), -- CRITICAL, WARNING
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'OPEN'
);

CREATE OR REPLACE PROCEDURE monitor_sales_health()
LANGUAGE plpgsql
AS $$
DECLARE
    mean_sales FLOAT;
    std_dev_sales FLOAT;
    current_hour_sales FLOAT;
    threshold FLOAT;
BEGIN
    -- 1. Calculate baseline from last 30 days of hourly sales
    SELECT AVG(hourly_rev), STDDEV(hourly_rev)
    INTO mean_sales, std_dev_sales
    FROM (
        SELECT 
            date_trunc('hour', transaction_date) as hr, 
            SUM(total_revenue) as hourly_rev
        FROM fact_sales
        WHERE transaction_date >= CURRENT_DATE - INTERVAL '30 days'
        GROUP BY 1
    ) sub;

    -- 2. Calculate sales for the current hour
    SELECT SUM(total_revenue) INTO current_hour_sales
    FROM fact_sales
    WHERE transaction_date >= date_trunc('hour', NOW());

    -- 3. Check for 3-Sigma Anomaly (Sales < Mean - 3*StdDev)
    threshold := mean_sales - (3 * std_dev_sales);

    IF current_hour_sales < threshold THEN
        INSERT INTO incident_log (type, description, severity)
        VALUES (
            'SALES_DROP', 
            format('Urgent: Sales for current hour (%s) is below 3-sigma threshold (%s). Baseline Mean: %s', 
                   round(current_hour_sales::numeric, 2), 
                   round(threshold::numeric, 2), 
                   round(mean_sales::numeric, 2)),
            'CRITICAL'
        );
    END IF;
END;
$$;
