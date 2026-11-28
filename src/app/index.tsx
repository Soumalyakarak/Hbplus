import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, StatusBar } from 'react-native';
import { colors, radius } from '../constants/theme';

export default function Index() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Simulated Google Sign-In with domain validation
  const handleGoogleSignIn = () => {
    setLoading(true);
    setErrorMessage('');

    setTimeout(() => {
      // Test email: change to non-hbplus.fit to test domain restriction error handling
      const mockGoogleUser = {
        name: 'Jane Doe',
        email: 'jane.doe@hbplus.fit',
      };

      const ALLOWED_DOMAIN = '@hbplus.fit';
      if (!mockGoogleUser.email.endsWith(ALLOWED_DOMAIN)) {
        setLoading(false);
        setErrorMessage(`Access restricted. Only accounts ending in ${ALLOWED_DOMAIN} are allowed.`);
        return;
      }

      setUser(mockGoogleUser);
      setLoading(false);
    }, 1000);
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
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
            onPress={handleGoogleSignIn}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color={colors.textInverse} />
            ) : (
              <Text style={styles.buttonPrimaryText}>Sign in with Google</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.caption}>
            Restricted access. Authorized domain credentials required.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.navBar}>
        <Text style={styles.navLogo}>HB+</Text>
        <TouchableOpacity style={styles.buttonSecondary} onPress={() => setUser(null)}>
          <Text style={styles.buttonSecondaryText}>Log Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.mainContent}>
        <View style={styles.card}>
          <Text style={styles.heading}>Welcome, {user.name}</Text>
          <Text style={styles.bodyText}>Authenticated Account:</Text>
          <Text style={styles.emailText}>{user.email}</Text>
          <View style={styles.divider} />
          <Text style={styles.statusBadge}>● Session Active (@hbplus.fit verified)</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 32,
    maxWidth: 520,
    alignSelf: 'center',
    width: '100%',
  },
  displayTitle: {
    color: colors.textInverse,
    fontSize: 48,
    fontWeight: '400',
    lineHeight: 56,
    marginBottom: 16,
    letterSpacing: -1,
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 19,
    fontFamily: 'Arial',
    marginBottom: 32,
  },
  buttonPrimary: {
    backgroundColor: colors.textInverse,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: radius.sm,
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonPrimaryText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Arial',
  },
  buttonSecondary: {
    backgroundColor: colors.surface,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: radius.sm,
  },
  buttonSecondaryText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontFamily: 'Arial',
  },
  errorContainer: {
    backgroundColor: 'rgba(255, 51, 51, 0.1)',
    borderLeftWidth: 3,
    borderColor: colors.error,
    padding: 12,
    marginBottom: 24,
    width: '100%',
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    fontFamily: 'Arial',
  },
  caption: {
    color: colors.textMuted,
    fontSize: 10,
    fontFamily: 'Arial',
    marginTop: 8,
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  navLogo: {
    color: colors.textInverse,
    fontSize: 24,
    fontWeight: 'bold',
  },
  mainContent: {
    flex: 1,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: colors.surface,
    padding: 32,
    borderRadius: radius.sm,
    width: '100%',
    maxWidth: 500,
  },
  heading: {
    fontSize: 28,
    color: colors.textPrimary,
    marginBottom: 12,
    fontFamily: 'Arial',
  },
  bodyText: {
    fontSize: 14,
    color: '#777777',
    fontFamily: 'Arial',
  },
  emailText: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: 'bold',
    marginBottom: 24,
    fontFamily: 'Arial',
  },
  divider: {
    height: 1,
    backgroundColor: '#cccccc',
    marginBottom: 16,
  },
  statusBadge: {
    fontSize: 12,
    color: '#008000',
    fontFamily: 'Arial',
  },
});