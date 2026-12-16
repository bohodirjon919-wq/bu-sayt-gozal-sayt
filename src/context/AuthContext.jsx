import { createContext, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../services/supabaseClient';

const AuthContext = createContext(null);

const STORAGE_USER_KEY = 'smart_edu_user';
const STORAGE_USERS_DB_KEY = 'smart_edu_users_db';

const DEFAULT_DEMO_USER = {
  id: 'demo-student-01',
  fullName: 'Alex Mercer',
  email: 'alex.mercer@smartedu.ai',
  gradeLevel: 'Undergraduate • Computer Science',
  preferredLanguage: 'English',
  bio: 'Passionate about calculus, modern web engineering, and applied AI.',
  avatarUrl: '',
  createdAt: '2026-01-15T09:00:00Z',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) {
        const u = data.session.user;
        setUser({
          id: u.id,
          email: u.email,
          fullName: u.user_metadata?.full_name || u.email.split('@')[0],
          gradeLevel: u.user_metadata?.grade_level || 'Self-Paced Learner',
          preferredLanguage: u.user_metadata?.preferred_language || 'English',
          bio: u.user_metadata?.bio || '',
          avatarUrl: u.user_metadata?.avatar_url || '',
        });
      }
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const u = session.user;
        setUser({
          id: u.id,
          email: u.email,
          fullName: u.user_metadata?.full_name || u.email.split('@')[0],
          gradeLevel: u.user_metadata?.grade_level || 'Self-Paced Learner',
          preferredLanguage: u.user_metadata?.preferred_language || 'English',
          bio: u.user_metadata?.bio || '',
          avatarUrl: u.user_metadata?.avatar_url || '',
        });
      } else {
        setUser(null);
      }
    });

    return () => listener?.subscription?.unsubscribe();
  }, []);

  const persistDemoUser = (nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  };

  const login = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new Error(error.message);
      return;
    }

    const db = JSON.parse(localStorage.getItem(STORAGE_USERS_DB_KEY) || '[]');
    const found = db.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      if (found.password !== password) {
        throw new Error('Incorrect password. Please try again.');
      }
      const { password: _pw, ...safeUser } = found;
      persistDemoUser(safeUser);
      return;
    }

    if (email.toLowerCase() === DEFAULT_DEMO_USER.email) {
      persistDemoUser(DEFAULT_DEMO_USER);
      return;
    }

    throw new Error('No account found with that email. Try Demo Sign-In or Register.');
  };

  const loginAsDemo = async () => {
    persistDemoUser(DEFAULT_DEMO_USER);
  };

  const register = async ({ fullName, email, password, gradeLevel }) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, grade_level: gradeLevel || 'Student' },
        },
      });
      if (error) throw new Error(error.message);
      return;
    }

    const db = JSON.parse(localStorage.getItem(STORAGE_USERS_DB_KEY) || '[]');
    if (db.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `student-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      gradeLevel: gradeLevel || 'High School / University',
      preferredLanguage: 'English',
      bio: 'Excited to learn faster with Smart Education AI!',
      avatarUrl: '',
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify([...db, newUser]));
    const { password: _pw, ...safeUser } = newUser;
    persistDemoUser(safeUser);
  };

  const resetPassword = async (email) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw new Error(error.message);
      return;
    }
    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
  };

  const updateProfile = async (updates) => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: updates.fullName,
          grade_level: updates.gradeLevel,
          preferred_language: updates.preferredLanguage,
          bio: updates.bio,
          avatar_url: updates.avatarUrl,
        },
      });
      if (error) throw new Error(error.message);
    }

    const updated = { ...user, ...updates };
    persistDemoUser(updated);

    const db = JSON.parse(localStorage.getItem(STORAGE_USERS_DB_KEY) || '[]');
    const idx = db.findIndex((u) => u.id === updated.id);
    if (idx !== -1) {
      db[idx] = { ...db[idx], ...updates };
      localStorage.setItem(STORAGE_USERS_DB_KEY, JSON.stringify(db));
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    persistDemoUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        loginAsDemo,
        register,
        resetPassword,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
