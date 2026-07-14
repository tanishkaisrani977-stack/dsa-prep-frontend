import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Button, Card } from '../components/common';
import { COLORS } from '../theme';
import { ROUTES } from '../constants/routes';
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from '../constants/app';

const FEATURES = [
  { icon: '◈', title: 'Structured Roadmap', description: 'Follow a curated path from foundations to advanced topics.' },
  { icon: '▣', title: 'Question Bank', description: '500+ problems with difficulty levels, company tags, and topics.' },
  { icon: '▤', title: 'AI Mentor', description: 'Get hints, complexity analysis, and mock interviews powered by AI.' },
  { icon: '⌁', title: 'Progress Tracking', description: 'Track completion, streaks, and performance analytics.' },
  { icon: '≡', title: 'Revision System', description: 'Smart revision sheets and spaced repetition for retention.' },
  { icon: '⌕', title: 'Contest Tracker', description: 'Track platform contests and compare your performance.' },
];

export function LandingScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Hero Section */}
      <View
        style={{
          paddingHorizontal: 24,
          paddingTop: 80,
          paddingBottom: 60,
          alignItems: 'center',
          backgroundColor: COLORS.bg,
        }}
      >
        <Text style={{ fontSize: 48, fontWeight: '900', color: COLORS.blue, marginBottom: 8 }}>
          {APP_NAME}
        </Text>
        <Text
          style={{
            fontSize: 32,
            fontWeight: '900',
            color: COLORS.text,
            textAlign: 'center',
            maxWidth: 600,
            marginBottom: 16,
          }}
        >
          {APP_TAGLINE}
        </Text>
        <Text
          style={{
            fontSize: 17,
            color: '#4B5265',
            textAlign: 'center',
            lineHeight: 27,
            maxWidth: 560,
            marginBottom: 32,
          }}
        >
          {APP_DESCRIPTION}
        </Text>
        <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            title="Get Started Free"
            onPress={() => navigation.navigate(ROUTES.REGISTER)}
            size="lg"
          />
          <Button
            title="View Dashboard"
            onPress={() => navigation.navigate(ROUTES.DASHBOARD)}
            variant="outline"
            size="lg"
          />
        </View>
      </View>

      {/* Features Grid */}
      <View style={{ paddingHorizontal: 24, paddingBottom: 60, gap: 24 }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: '900',
            color: COLORS.text,
            textAlign: 'center',
            marginBottom: 8,
          }}
        >
          Everything you need to crack DSA
        </Text>
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 20,
            justifyContent: 'center',
          }}
        >
          {FEATURES.map((feature) => (
            <Card
              key={feature.title}
              variant="elevated"
              style={{ width: 300, minHeight: 140 }}
            >
              <Text style={{ fontSize: 28, color: COLORS.blue, marginBottom: 8 }}>{feature.icon}</Text>
              <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.text, marginBottom: 4 }}>
                {feature.title}
              </Text>
              <Text style={{ fontSize: 13, color: '#4B5265', lineHeight: 20 }}>{feature.description}</Text>
            </Card>
          ))}
        </View>
      </View>

      {/* CTA Section */}
      <View
        style={{
          backgroundColor: COLORS.ink,
          paddingHorizontal: 24,
          paddingVertical: 60,
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 28, fontWeight: '900', color: '#fff', textAlign: 'center', marginBottom: 12 }}>
          Start Your DSA Journey Today
        </Text>
        <Text
          style={{
            fontSize: 15,
            color: '#BFD2EA',
            textAlign: 'center',
            maxWidth: 480,
            lineHeight: 24,
            marginBottom: 24,
          }}
        >
          Join thousands of developers preparing for coding interviews with structured learning and AI-powered
          assistance.
        </Text>
        <Button
          title="Create Free Account"
          onPress={() => navigation.navigate(ROUTES.REGISTER)}
          size="lg"
        />
      </View>

      {/* Footer */}
      <View style={{ padding: 24, alignItems: 'center' }}>
        <Text style={{ color: COLORS.muted, fontSize: 13 }}>
          © 2026 {APP_NAME}. All rights reserved.
        </Text>
      </View>
    </ScrollView>
  );
}