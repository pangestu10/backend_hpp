import { firebaseAdmin } from '../config/firebase.js';
import { supabase } from '../config/supabase.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Unauthorized: Missing token'
      });
    }

    const token = authHeader.split(' ')[1];

    // 🔐 Verify Firebase ID Token
    const decodedToken = await firebaseAdmin
      .auth()
      .verifyIdToken(token);

    const firebaseUid = decodedToken.uid;
    const email = decodedToken.email ?? null;

    // 🔍 Cari user di Supabase
    let { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('firebase_uid', firebaseUid)
      .single();

    // 👤 Auto-create user jika belum ada
    if (!user) {
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert({
          firebase_uid: firebaseUid,
          email
        })
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      user = newUser;
    }

    // 🔗 Inject ke request
    req.user = user;

    next();

  } catch (error) {
    console.error('Auth error:', error.message);

    return res.status(401).json({
      message: 'Unauthorized',
      error: error.message
    });
  }
};
