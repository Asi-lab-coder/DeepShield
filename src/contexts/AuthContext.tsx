import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase, UserProfile } from '../lib/supabase';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface User {
  id: string;
  email: string;
  name: string;
  reports: any[];
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
  addReport: (report: any) => void;
  updateReport: (reportId: string, updates: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await loadUserProfile(session.user);
        } else {
          setUser(null);
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        await loadUserProfile(session.user);
      }
    } catch (error) {
      console.error('Error checking user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadUserProfile = async (authUser: SupabaseUser) => {
    try {
      const { data: profile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle();

      if (error) throw error;

      const savedReports = localStorage.getItem(`reports_${authUser.email}`);
      const userReports = savedReports ? JSON.parse(savedReports) : [];

      setUser({
        id: authUser.id,
        email: authUser.email || '',
        name: profile?.username || authUser.email?.split('@')[0] || 'User',
        reports: userReports
      });
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  };

  const signup = async (email: string, password: string, username: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        await loadUserProfile(data.user);
      }
    } catch (error: any) {
      console.error('Signup error:', error);
      throw new Error(error.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      if (data.user) {
        await loadUserProfile(data.user);
      }
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const addReport = (report: any) => {
    if (!user) return;

    const newReport = {
      ...report,
      id: `RPT-${Date.now().toString().slice(-6)}`,
      userId: user.id,
      date: new Date().toISOString()
    };

    const updatedReports = [...user.reports, newReport];

    setUser({
      ...user,
      reports: updatedReports
    });

    localStorage.setItem(`reports_${user.email}`, JSON.stringify(updatedReports));
  };

  const updateReport = (reportId: string, updates: any) => {
    if (!user) return;

    const updatedReports = user.reports.map(report =>
      report.id === reportId ? { ...report, ...updates } : report
    );

    setUser({
      ...user,
      reports: updatedReports
    });

    localStorage.setItem(`reports_${user.email}`, JSON.stringify(updatedReports));
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading, addReport, updateReport }}>
      {children}
    </AuthContext.Provider>
  );
};
