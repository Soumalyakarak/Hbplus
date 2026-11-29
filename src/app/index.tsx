import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabase'; // Adjust path if needed
import { signInWithGoogle, validateUserDomain } from '../services/authService';
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';

export default function Index() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    // 1. Check active session on app load / OAuth redirect return
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleSessionValidation(session);
    });

    // 2. Listen for real-time auth changes (handles the OAuth callback redirect)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      handleSessionValidation(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSessionValidation = async (currentSession: Session | null) => {
    if (!currentSession) {
      setSession(null);
      setLoading(false);
      return;
    }

    // Verify domain restriction (@hbplus.fit)
    const result = await validateUserDomain();
    if (result.authorized) {
      setErrorMessage('');
      setSession(currentSession);
    } else {
      setSession(null);
      setErrorMessage(result.error || 'Access restricted to @hbplus.fit accounts only.');
    }
    setLoading(false);
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setErrorMessage('');

    const { error } = await signInWithGoogle();
    if (error) {
      setErrorMessage(error.message);
      setLoading(false);
    }
    // Note: On success, Supabase redirects the browser/app, and onAuthStateChange picks it up automatically.
  };

  // Format display name from authenticated email
  const userEmail = session?.user?.email || '';
  const rawName = userEmail ? userEmail.split('@')[0].replace(/[._]/g, ' ') : '';
  const formattedName = rawName ? rawName.replace(/\b\w/g, (char) => char.toUpperCase()) : 'User';

  return (
    <>
      <StatusBar barStyle="light-content" />
      {!session ? (
        <LoginPage
          onGoogleSignIn={handleGoogleSignIn}
          loading={loading}
          errorMessage={errorMessage}
        />
      ) : (
        <DashboardPage
          onLogout={async () => {
            await supabase.auth.signOut();
            setSession(null);
          }}
        />
      )}
    </>
  );
}