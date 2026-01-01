import { supabase } from '../config/supabase.js';

/**
 * GET /reports/daily?month=YYYY-MM-01
 */
export const getDailyReport = async (req, res) => {
  try {
    const { month } = req.query;

    if (!month) {
      return res.status(400).json({
        message: 'month parameter required (YYYY-MM-01)'
      });
    }

    const { data, error } = await supabase.rpc(
      'daily_sales_report',
      {
        p_user_id: req.user.id,
        p_month: month
      }
    );

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch daily report',
      error: error.message
    });
  }
  /**
 * GET /reports/monthly?year=2025
 */

};

export const getMonthlyReport = async (req, res) => {
  try {
    const { year } = req.query;

    if (!year) {
      return res.status(400).json({
        message: 'year parameter required'
      });
    }

    const { data, error } = await supabase.rpc(
      'monthly_sales_report',
      {
        p_user_id: req.user.id,
        p_year: parseInt(year)
      }
    );

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch monthly report',
      error: error.message
    });
  }
};