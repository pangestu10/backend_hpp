create or replace function monthly_sales_report(
  p_user_id uuid,
  p_year int
)
returns table (
  month text,
  total_revenue numeric,
  total_profit numeric,
  avg_margin numeric
)
language sql
as $$
  select
    to_char(h.date, 'Month') as month,
    sum(h.revenue) as total_revenue,
    sum(h.profit) as total_profit,
    avg(h.margin) as avg_margin
  from hpp_records h
  join products p on p.id = h.product_id
  where p.user_id = p_user_id
    and extract(year from h.date) = p_year
  group by to_char(h.date, 'Month'), extract(month from h.date)
  order by extract(month from h.date);
$$;
