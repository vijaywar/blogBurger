import { useState } from 'react';
import { authService } from '../services/auth/auth.service';
import { useAuthContext } from '../contexts/AuthContext';
import type { User } from '../types';

interface UseAuthReturn {
  user: User | null;
  loading: boolean;
  authLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

export const useAuth = (): UseAuthReturn => {
  const { user, loading } = useAuthContext();
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: unknown) => {
    const message =
      err instanceof Error ? err.message : 'An unexpected error occurred';
    // Clean up Firebase error messages for display
    setError(
      message
        .replace('Firebase: ', '')
        .replace(/\(auth\/.*?\)\.?/, '')
        .trim(),
    );
  };

  const signIn = async (email: string, password: string) => {
    setAuthLoading(true);
    setError(null);
    try {
      await authService.signIn(email, password);
    } catch (err) {
      handleError(err);
    } finally {
      setAuthLoading(false);
    }
  };

  const signUp = async (
    email: string,
    password: string,
    displayName: string,
  ) => {
    setAuthLoading(true);
    setError(null);
    try {
      await authService.signUp(email, password, displayName);
    } catch (err) {
      handleError(err);
    } finally {
      setAuthLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setAuthLoading(true);
    setError(null);
    try {
      await authService.signInWithGoogle();
    } catch (err) {
      handleError(err);
    } finally {
      setAuthLoading(false);
    }
  };

  const signOut = async () => {
    setAuthLoading(true);
    try {
      await authService.signOut();
    } catch (err) {
      handleError(err);
    } finally {
      setAuthLoading(false);
    }
  };

  return {
    user,
    loading,
    authLoading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    error,
    clearError: () => setError(null),
  };
};
