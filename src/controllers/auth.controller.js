import { firebaseAdmin } from '../config/firebase.js';
import { supabase } from '../config/supabase.js';

/**
 * REGISTER USER
 * POST /auth/register
 */
export const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required',
        errors: []
      });
    }

    // 1️⃣ Create Firebase user
    const userRecord = await firebaseAdmin.auth().createUser({
      email,
      password
    });

    // 2️⃣ Insert to Supabase users table
    const { data, error } = await supabase
      .from('users')
      .insert({
        firebase_uid: userRecord.uid,
        email
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message,
      errors: []
    });
  }
};

/**
 * LOGIN USER
 * POST /auth/login
 *
 * NOTE:
 * Login sebenarnya terjadi di Flutter via Firebase SDK.
 * Endpoint ini hanya untuk konsistensi API (opsional).
 */
export const loginUser = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        status: 'error',
        message: 'Email is required',
        errors: []
      });
    }

    const user = await firebaseAdmin.auth().getUserByEmail(email);

    res.json({
      status: 'success',
      message: 'Login success (handled by Firebase client)',
      data: {
        uid: user.uid,
        email: user.email
      }
    });
  } catch (error) {
    res.status(401).json({
      status: 'error',
      message: 'Invalid credentials',
      errors: []
    });
  }
};
