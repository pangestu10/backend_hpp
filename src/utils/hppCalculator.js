export const calculateHPP = ({
  qty_produced,
  qty_sold,
  total_cost,
  sell_price
}) => {
  const hpp_unit = total_cost / qty_produced;
  const revenue = qty_sold * sell_price;
  const cost_sold = qty_sold * hpp_unit;
  const profit = revenue - cost_sold;
  const margin = revenue === 0 ? 0 : (profit / revenue) * 100;

  return {
    hpp_unit,
    revenue,
    profit,
    margin
  };
};
