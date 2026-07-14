import React from 'react';
import { Text, View } from 'react-native';

import { Card } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { COLORS } from '../theme';
import { useProgressContext } from '../context/ProgressContext';

const ACHIEVEMENTS = [
  { id: '1', icon: '★', title: 'First Solve', description: 'Solve your first problem', unlocked: true },
  { id: '2', icon: '★★', title: 'Getting Started', description: 'Solve 5 problems', unlocked: true },
  { id: '3', icon: '★★★', title: 'Dedicated', description: 'Solve 25 problems', unlocked: false },
  { id: '4', icon: '🔥', title: 'On Fire', description: '7-day streak', unlocked: false },
  { id: '5', icon: '💪', title: 'Warrior', description: 'Solve 50 problems', unlocked: false },
  { id: '6', icon: '👑', title: 'DSA Master', description: 'Complete all problems', unlocked: false },
];

export function AchievementsScreen() {
  const styles = useDashboardStyles();
  const { solvedCount } = useProgressContext();

  const achievements = ACHIEVEMENTS.map((a) => ({
    ...a,
    unlocked: a.unlocked || (a.id === '3' && solvedCount >= 25) || (a.id === '5' && solvedCount >= 50),
  }));

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Achievements</Text>
        <Text style={styles.screenSubtitle}>
          {unlockedCount}/{achievements.length} achievements unlocked
        </Text>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
        {achievements.map((achievement) => (
          <Card
            key={achievement.id}
            variant={achievement.unlocked ? 'elevated' : 'default'}
            style={{
              width: 160,
              alignItems: 'center',
              opacity: achievement.unlocked ? 1 : 0.5,
            }}
          >
            <Text style={{ fontSize: 32, marginBottom: 8 }}>{achievement.icon}</Text>
            <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.text, textAlign: 'center' }}>
              {achievement.title}
            </Text>
            <Text style={{ fontSize: 11, color: COLORS.muted, textAlign: 'center', marginTop: 4 }}>
              {achievement.description}
            </Text>
            <Text style={{ fontSize: 10, color: achievement.unlocked ? COLORS.green : COLORS.muted, marginTop: 8, fontWeight: '800' }}>
              {achievement.unlocked ? 'UNLOCKED' : 'LOCKED'}
            </Text>
          </Card>
        ))}
      </View>

      <Footer styles={styles} />
    </ScreenShell>
  );
}