import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Button, Card } from '../components/common';
import { COLORS } from '../theme';
import { ROUTES } from '../constants/routes';
import { APP_NAME } from '../constants/app';

export function RegisterScreen() {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    // In future phases, this will call authService.register()
    setTimeout(() => {
      setLoading(false);
      navigation.navigate(ROUTES.DASHBOARD);
    }, 1000);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, justifyContent: 'center', padding: 24 }}>
      <Card variant="elevated" style={{ maxWidth: 400, width: '100%', alignSelf: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: '900', color: COLORS.blue, textAlign: 'center', marginBottom: 4 }}>
          {APP_NAME}
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.muted, textAlign: 'center', marginBottom: 24 }}>
          Create your free account
        </Text>

        <View style={{ gap: 16 }}>
          <View>
            <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.text, marginBottom: 6 }}>Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor="#9AA3B8"
              style={{
                backgroundColor: COLORS.card,
                borderWidth: 1,
                borderColor: COLORS.line,
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 15,
                color: COLORS.text,
              }}
              accessibilityLabel="Full name"
            />
          </View>

          <View>
            <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.text, marginBottom: 6 }}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#9AA3B8"
              autoCapitalize="none"
              keyboardType="email-address"
              style={{
                backgroundColor: COLORS.card,
                borderWidth: 1,
                borderColor: COLORS.line,
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 15,
                color: COLORS.text,
              }}
              accessibilityLabel="Email address"
            />
          </View>

          <View>
            <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.text, marginBottom: 6 }}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password"
              placeholderTextColor="#9AA3B8"
              secureTextEntry
              style={{
                backgroundColor: COLORS.card,
                borderWidth: 1,
                borderColor: COLORS.line,
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 15,
                color: COLORS.text,
              }}
              accessibilityLabel="Password"
            />
          </View>

          <Button title="Create Account" onPress={handleRegister} loading={loading} fullWidth />

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4, marginTop: 8 }}>
            <Text style={{ color: COLORS.muted, fontSize: 13 }}>Already have an account?</Text>
            <Text
              style={{ color: COLORS.blue, fontSize: 13, fontWeight: '800' }}
              onPress={() => navigation.navigate(ROUTES.LOGIN)}
              accessibilityRole="button"
              accessibilityLabel="Sign in"
            >
              Sign In
            </Text>
          </View>

          <Text
            style={{ color: COLORS.muted, fontSize: 12, textAlign: 'center' }}
            onPress={() => navigation.navigate(ROUTES.LANDING)}
            accessibilityRole="button"
            accessibilityLabel="Back to home"
          >
            Back to Home
          </Text>
        </View>
      </Card>
    </View>
  );
}