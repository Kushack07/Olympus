-- ENGINE 2: CUSTOMER GOLD ATTRIBUTION
-- Goal: Identify long-term value and marketing channel efficacy using First Touch.

CREATE OR REPLACE VIEW gold_customer_attribution AS
WITH acquisition_touchpoints AS (
    -- Using FIRST_VALUE to find the entry channel for each customer
    SELECT 
        customer_id,
        first_visit_timestamp,
        utm_source,
        utm_medium,
        FIRST_VALUE(utm_source) OVER(
            PARTITION BY customer_id 
            ORDER BY first_visit_timestamp ASC
            ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
        ) as first_touch_channel
    FROM fact_web_traffic
),
customer_lifetime_value AS (
    -- Aggregating all time revenue
    SELECT 
        customer_key,
        SUM(total_revenue) as life_time_value,
        COUNT(order_id) as total_orders,
        MIN(transaction_date) as first_order_date
    FROM fact_sales
    GROUP BY 1
)
SELECT 
    at.first_touch_channel,
    at.utm_medium as acquisition_medium,
    COUNT(DISTINCT dc.customer_id) as total_customers_acquired,
    SUM(clv.life_time_value) as total_revenue_contribution,
    AVG(clv.life_time_value) as avg_ltv_per_customer,
    SUM(clv.life_time_value) / COUNT(DISTINCT clv.customer_key) as channel_roi_score
FROM acquisition_touchpoints at
JOIN dim_customers dc ON at.customer_id = dc.customer_id
LEFT JOIN customer_lifetime_value clv ON dc.customer_key = clv.customer_key
GROUP BY 1, 2
ORDER BY channel_roi_score DESC;
