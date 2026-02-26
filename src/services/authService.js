import { supabase } from './supabaseClient';

// ─── Register User ───────────────────────────────────────────────────────────
export async function registerUser(email, password, name) {
  try {
    // Validate inputs
    if (!email || !password || !name) {
      throw new Error('Email, password, and name are required');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name,
          role: 'customer'
        }
      }
    });

    if (authError) throw authError;

    // Store user profile in users table with customer role
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          id: authData.user.id,
          email,
          name,
          role: 'customer',
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;

    // Add isAdmin flag for consistency
    const userWithRole = {
      ...data[0],
      role: 'customer',
      isAdmin: false
    };

    return userWithRole;
  } catch (error) {
    console.error('Registration error:', error);
    throw new Error(error.message || 'Registration failed');
  }
}

// ─── Sign Up (Backward Compatibility) ────────────────────────────────────────
export async function signUp({ email, password, name, role = 'customer' }) {
  try {
    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) throw authError;

    // Store user profile in users table
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          id: authData.user.id,
          email,
          name,
          role,
          created_at: new Date().toISOString(),
        },
      ])
      .select();

    if (error) throw error;

    // Add isAdmin flag for consistency
    const userWithRole = {
      ...data[0],
      role: data[0].role || 'customer',
      isAdmin: (data[0].role || 'customer') === 'admin'
    };

    return { user: userWithRole, authData };
  } catch (error) {
    throw new Error(error.message || 'Sign up failed');
  }
}

// ─── Sign In ─────────────────────────────────────────────────────────────────
export async function signIn(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Fetch user profile
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (profileError) throw profileError;

    // Ensure role is set and add isAdmin flag
    const userWithRole = {
      ...profile,
      role: profile.role || 'customer',
      isAdmin: (profile.role || 'customer') === 'admin'
    };

    return { user: userWithRole, session: data.session };
  } catch (error) {
    throw new Error(error.message || 'Sign in failed');
  }
}

// ─── Sign Out ────────────────────────────────────────────────────────────────
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    throw new Error(error.message || 'Sign out failed');
  }
}

// ─── Get Current User (with role and complete profile) ──────────────────────
export async function getCurrentUser() {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) return null;

    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) return null;

    // Ensure role is set, default to 'customer'
    return {
      ...profile,
      role: profile.role || 'customer',
      isAdmin: (profile.role || 'customer') === 'admin'
    };
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
}

// ─── Check if user is admin ─────────────────────────────────────────────────
export async function isAdmin(user = null) {
  try {
    const userToCheck = user || await getCurrentUser();
    return userToCheck?.role === 'admin';
  } catch (error) {
    return false;
  }
}

// ─── Listen for auth state changes ──────────────────────────────────────────
export function onAuthStateChange(callback) {
  const { data: { subscription } } = supabase.auth.onAuthStateChange(
    async (event, session) => {
      if (session) {
        const user = await getCurrentUser();
        // Ensure user always has role and isAdmin
        const userWithRole = {
          ...user,
          role: user?.role || 'customer',
          isAdmin: (user?.role || 'customer') === 'admin'
        };
        callback(userWithRole, event);
      } else {
        callback(null, event);
      }
    }
  );
  return subscription;
}

// ─── Get User by Email ───────────────────────────────────────────────────────
export async function getUserByEmail(email) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error) return null;
    return data;
  } catch (error) {
    return null;
  }
}
