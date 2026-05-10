import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const { toast } = useToast();

  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState(null);

  const fetchUserRole = useCallback(async (userId) => {
    if (!userId) {
      setUserRole(null);
      return;
    }
    try {
      const { data, error } = await supabase
        .from('users')
        .select('role')
        .eq('id', userId)
        .single();
      
      if (error) throw error;
      setUserRole(data?.role || null);
    } catch (error) {
      console.error("Error fetching user role:", error.message);
      setUserRole(null);
    }
  }, []);

  const handleSession = useCallback(async (session) => {
    setSession(session);
    const currentUser = session?.user ?? null;
    setUser(currentUser);
    await fetchUserRole(currentUser?.id);
    setLoading(false);
  }, [fetchUserRole]);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      handleSession(session);
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        handleSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, [handleSession]);

  const signUp = useCallback(async (email, password, options) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options,
    });

    if (error) {
      toast({
        variant: "destructive",
        title: "Sign up Failed",
        description: error.message || "Something went wrong",
      });
    }

    return { data, error };
  }, [toast]);

  const signIn = useCallback(async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast({
        variant: "destructive",
        title: "Sign in Failed",
        description: error.message || "Something went wrong",
      });
    }

    return { data, error };
  }, [toast]);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      toast({
        variant: "destructive",
        title: "Sign out Failed",
        description: error.message || "Something went wrong",
      });
    }

    return { error };
  }, [toast]);

  const sendOtp = useCallback(async (email) => {
    const { data, error } = await supabase.functions.invoke('send-otp', {
      body: { email },
    });
    if (error) {
      toast({ variant: "destructive", title: "Failed to send OTP", description: error.message });
    }
    return { data, error };
  }, [toast]);

  const verifyOtpAndSignIn = useCallback(async (email, otp) => {
    const { data, error } = await supabase.functions.invoke('verify-otp', {
      body: { email, otp },
    });

    if (error) {
      toast({ variant: "destructive", title: "Failed to verify OTP", description: error.message });
      return { error };
    }

    // The function returns session data on success. Set the session.
    const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
    });

    if (sessionError) {
        toast({ variant: "destructive", title: "Login failed after verification", description: sessionError.message });
        return { error: sessionError };
    }
    
    return { data: sessionData };
  }, [toast]);

  const value = useMemo(() => ({
    user,
    session,
    loading,
    userRole,
    signUp,
    signIn,
    signOut,
    sendOtp,
    verifyOtpAndSignIn,
  }), [user, session, loading, userRole, signUp, signIn, signOut, sendOtp, verifyOtpAndSignIn]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};