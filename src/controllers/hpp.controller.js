import { supabase } from '../config/supabase.js';
import { calculateHPP } from '../utils/hppCalculator.js';

/**
 * POST /hpp
 * Create HPP record
 */
export const createHPP = async (req, res) => {
  try {
    const {
      product_id,
      date,
      qty_produced,
      qty_sold,
      total_cost,
      sell_price
    } = req.body;

    if (
      !product_id ||
      !date ||
      qty_produced == null ||
      qty_sold == null ||
      total_cost == null ||
      sell_price == null
    ) {
      return res.status(400).json({
        message: 'Incomplete HPP data'
      });
    }

    // 🔢 Hitung HPP
    const result = calculateHPP({
      qty_produced,
      qty_sold,
      total_cost,
      sell_price
    });

    // 🔐 Pastikan produk milik user
    const { data: product } = await supabase
      .from('products')
      .select('id')
      .eq('id', product_id)
      .eq('user_id', req.user.id)
      .single();

    if (!product) {
      return res.status(403).json({
        message: 'Unauthorized product access'
      });
    }

    const { data, error } = await supabase
      .from('hpp_records')
      .insert({
        product_id,
        date,
        qty_produced,
        qty_sold,
        total_cost,
        hpp_unit: result.hpp_unit,
        sell_price,
        revenue: result.revenue,
        profit: result.profit,
        margin: result.margin
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create HPP',
      error: error.message
    });
  }
};

/**
 * GET /hpp?product_id=
 * Get HPP history by product
 */
export const getHPPHistory = async (req, res) => {
  try {
    const { product_id } = req.query;

    if (!product_id) {
      return res.status(400).json({
        message: 'product_id is required'
      });
    }

    const { data, error } = await supabase
      .from('hpp_records')
      .select(`
        id,
        date,
        qty_produced,
        qty_sold,
        total_cost,
        hpp_unit,
        sell_price,
        revenue,
        profit,
        margin,
        products!inner(user_id)
      `)
      .eq('product_id', product_id)
      .eq('products.user_id', req.user.id)
      .order('date', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch HPP history',
      error: error.message
    });
  }
};
