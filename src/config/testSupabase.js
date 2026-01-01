import { supabase } from './supabase.js';

const test = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .limit(1);

  if (error) {
    console.error('❌ Supabase error:', error.message);
  } else {
    console.log('✅ Supabase connected:', data);
  }
};

test();
