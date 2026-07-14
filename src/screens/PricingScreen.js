import React from 'react';
import { Text, View } from 'react-native';

import { Button, Card } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { COLORS } from '../theme';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    features: ['50 problems/month', 'Basic roadmap access', 'Community support'],
    cta: 'Get Started',
    variant: 'outline',
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    features: ['Unlimited problems', 'AI Mentor access', 'Mock interviews', 'Detailed analytics'],
    cta: 'Start Trial',
    variant: 'primary',
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '$29',
    period: '/month',
    features: ['Everything in Pro', 'Priority AI support', 'Custom study plans', 'Team features', 'API access'],
    cta: 'Go Premium',
    variant: 'outline',
  },
];

export function PricingScreen() {
  const styles = useDashboardStyles();

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Pricing</Text>
        <Text style={styles.screenSubtitle}>
          Choose the plan that fits your preparation journey.
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 20,
          justifyContent: 'center',
        }}
      >
        {PLANS.map((plan) => (
          <Card
            key={plan.name}
            variant={plan.highlighted ? 'elevated' : 'default'}
            style={{
              width: 280,
              padding: 24,
              ...(plan.highlighted ? { borderColor: COLORS.blue, borderWidth: 2 } : {}),
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: '900', color: COLORS.text, marginBottom: 4 }}>
              {plan.name}
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', marginBottom: 20 }}>
              <Text style={{ fontSize: 36, fontWeight: '900', color: COLORS.blue }}>{plan.price}</Text>
              <Text style={{ fontSize: 14, color: COLORS.muted, marginLeft: 4 }}>{plan.period}</Text>
            </View>
            <View style={{ gap: 10, marginBottom: 24 }}>
              {plan.features.map((feature) => (
                <View key={feature} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={{ color: COLORS.green }}>✓</Text>
                  <Text style={{ color: '#4B5265', fontSize: 13, fontWeight: '600' }}>{feature}</Text>
                </View>
              ))}
            </View>
            <Button
              title={plan.cta}
              onPress={() => {}}
              variant={plan.variant}
              fullWidth
            />
          </Card>
        ))}
      </View>

      <Footer styles={styles} />
    </ScreenShell>
  );
}