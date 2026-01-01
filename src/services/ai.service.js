import axios from 'axios';

export const generateInsight = async (data, type = 'daily') => {
  try {
    if (!data || data.length === 0) {
      return 'No data available for insight generation.';
    }

    // Calculate metrics
    const totalRevenue = data.reduce((sum, record) => sum + (record.revenue || 0), 0);
    const totalProfit = data.reduce((sum, record) => sum + (record.profit || 0), 0);
    const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue * 100).toFixed(2) : 0;

    // Get AI API configuration from environment
    const AI_BASE_URL = process.env.AI_BASE_URL;
    const AI_API_KEY = process.env.AI_API_KEY;
    const AI_MODEL = process.env.AI_MODEL;

    if (!AI_API_KEY || AI_API_KEY === 'sk-xxxx') {
      // Fallback to simple analysis if AI API is not configured
      return generateSimpleInsight(totalRevenue, totalProfit, profitMargin, type);
    }

    // Prepare data for AI
    const prompt = `Analyze this ${type} business data and provide insights:
    - Total Revenue: $${totalRevenue}
    - Total Profit: $${totalProfit}
    - Profit Margin: ${profitMargin}%
    - Number of records: ${data.length}
    
    Provide business insights, recommendations, and trends in 2-3 sentences.`;

    // Call AI API
    const response = await axios.post(
      AI_BASE_URL,
      {
        model: AI_MODEL,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 150,
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${AI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    console.error('AI Service Error:', error.message);
    
    // Fallback to simple analysis
    const totalRevenue = data.reduce((sum, record) => sum + (record.revenue || 0), 0);
    const totalProfit = data.reduce((sum, record) => sum + (record.profit || 0), 0);
    const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue * 100).toFixed(2) : 0;
    
    return generateSimpleInsight(totalRevenue, totalProfit, profitMargin, type);
  }
};

function generateSimpleInsight(revenue, profit, margin, type) {
  if (revenue === 0) {
    return `No revenue recorded for this ${type} period. Consider reviewing your sales strategy.`;
  }
  
  if (margin > 20) {
    return `Excellent performance! Your ${margin}% profit margin indicates strong profitability for this ${type} period.`;
  } else if (margin > 10) {
    return `Good performance with ${margin}% profit margin. Look for opportunities to optimize costs for better profitability.`;
  } else {
    return `Your ${margin}% profit margin needs attention. Consider reviewing pricing strategy and cost management for this ${type} period.`;
  }
}
