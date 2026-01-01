import { generateInsight } from '../services/ai.service.js';
import { supabase } from '../config/supabase.js';

export const getAIInsight = async (req, res) => {
  try {
    const { date, type = 'daily' } = req.body;

    const { data } = await supabase
      .from('hpp_records')
      .select('revenue, profit')
      .eq('date', date);

    const insight = await generateInsight(data, type);

    res.json({ insight });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
