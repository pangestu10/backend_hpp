create or replace function daily_sales_report(
  p_user_id uuid,
  p_month date
)
returns table (
  date date,
  total_qty_sold integer,
  total_revenue numeric,
  total_profit numeric
)
language sql
as $$
  select
    h.date,
    sum(h.qty_sold)::int as total_qty_sold,
    sum(h.revenue) as total_revenue,
    sum(h.profit) as total_profit
  from hpp_records h
  join products p on p.id = h.product_id
  where p.user_id = p_user_id
    and date_trunc('month', h.date) = date_trunc('month', p_month)
  group by h.date
  order by h.date asc;
$$;
