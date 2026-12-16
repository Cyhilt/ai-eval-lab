-- Only resolved cases enter the confusion matrix. Pool counts before calculating rates.
WITH expanded AS (
    SELECT category, initial, gold FROM review
    UNION ALL
    SELECT '全部', initial, gold FROM review
), counts AS (
    SELECT category,
           SUM(initial='问题' AND gold='问题') AS tp,
           SUM(initial='问题' AND gold='正常') AS fp,
           SUM(initial='正常' AND gold='问题') AS fn,
           SUM(initial='正常' AND gold='正常') AS tn,
           SUM(gold='待核验') AS pending
    FROM expanded
    GROUP BY category
)
SELECT *,
       ROUND(1.0 * tp / NULLIF(tp + fp, 0), 4) AS precision,
       ROUND(1.0 * tp / NULLIF(tp + fn, 0), 4) AS recall
FROM counts
ORDER BY category='全部', category;
