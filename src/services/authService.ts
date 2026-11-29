import { supabase } from './supabase';
import { Platform } from 'react-native';
import * as Linking from 'expo-linking';

const ALLOWED_DOMAIN = '@hbplus.fit';

export async function signInWithGoogle() {
  const redirectTo = Platform.OS === 'web' 
    ? window.location.origin 
    : Linking.createURL('/auth/callback');

  return await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: {
        access_type: 'offline',
        prompt: 'consent',
      },
    },
  });
}

export async function validateUserDomain(){
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user?.email) return { authorized: false };

  const email = session.user.email;
  if(!email.endsWith(ALLOWED_DOMAIN)){
    await supabase.auth.signOut();
    return { 
      authorized: false, 
      error: `Access restricted to ${ALLOWED_DOMAIN} accounts only.` 
    };
  }

  return { authorized: true, user: session.user };
}