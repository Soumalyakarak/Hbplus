import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { colors } from '../constants/theme';
import GoogleIcon from '../components/GoogleIcon'; 

interface LoginPageProps {
  onGoogleSignIn: () => void | Promise<void>;
  loading: boolean;
  errorMessage: string;
}

export default function LoginPage({ onGoogleSignIn, loading, errorMessage }: LoginPageProps) {
  return (
    <View style={styles.container}>
      <View style={styles.contentBox}>
        <Text style={styles.displayTitle}>WORK LIVE THRIVE</Text>
        <Text style={styles.subtitle}>HB+ Portal Authentication</Text>

        {errorMessage ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={styles.buttonPrimary}
          onPress={onGoogleSignIn}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <GoogleIcon width={18} height={18} />
              <span style={{ fontFamily: 'Arial', fontWeight: '600', fontSize: '15px', color: '#1d1d1d' }}>
                Sign in with Google
              </span>
            </div>
          )}
        </TouchableOpacity>

        <Text style={styles.caption}>
          Restricted access. Authorized credentials required.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  contentBox: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    // Card background, borders, and padding removed for an open, natural layout
  },
  displayTitle: {
    color: colors.textInverse,
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -1.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    color: '#777777',
    fontSize: 12,
    fontFamily: 'monospace',
    letterSpacing: 2,
    marginBottom: 40,
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: 'rgba(255, 92, 92, 0.1)',
    borderWidth: 1,
    borderColor: '#ff5c5c',
    borderRadius: 6,
    padding: 12,
    marginBottom: 24,
    width: '100%',
  },
  errorText: {
    color: '#ff5c5c',
    fontSize: 13,
    textAlign: 'center',
  },
  buttonPrimary: {
    width: '100%',
    backgroundColor: '#ffffff',
    paddingVertical: 16,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  caption: {
    color: '#777777',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    fontFamily: 'monospace',
    letterSpacing: 0.5,
  },
});