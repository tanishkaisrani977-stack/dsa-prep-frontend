import React from 'react';
import { Text, View } from 'react-native';

import { Card } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { COLORS } from '../theme';
import { useProgressContext } from '../context/ProgressContext';

const MOCK_LEADERBOARD = [
  { rank: 1, name: 'Alex Chen', solved: 156, streak: 45 },
  { rank: 2, name: 'Sarah Kim', solved: 142, streak: 38 },
  { rank: 3, name: 'James Wilson', solved: 128, streak: 30 },
  { rank: 4, name: 'Priya Patel', solved: 115, streak: 22 },
  { rank: 5, name: 'You', solved: 0, streak: 0, isYou: true },
];

export function LeaderboardScreen() {
  const styles = useDashboardStyles();
  const { solvedCount } = useProgressContext();

  // Update "You" row with real data
  const leaderboard = MOCK_LEADERBOARD.map((entry) =>
    entry.isYou ? { ...entry, solved: solvedCount } : entry
  );

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Leaderboard</Text>
        <Text style={styles.screenSubtitle}>Compete with peers and track your ranking.</Text>
      </View>

      <Card variant="elevated" padded={false}>
        <View style={{ padding: 22 }}>
          <View style={{ flexDirection: 'row', paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: COLORS.line }}>
            <Text style={{ width: 50, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1 }}>RANK</Text>
            <Text style={{ flex: 1, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1 }}>NAME</Text>
            <Text style={{ width: 70, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1, textAlign: 'right' }}>SOLVED</Text>
            <Text style={{ width: 70, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1, textAlign: 'right' }}>STREAK</Text>
          </View>
          {leaderboard.map((entry) => (
            <View
              key={entry.rank}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: '#F0F2F8',
                backgroundColor: entry.isYou ? COLORS.blueSoft : 'transparent',
                borderRadius: entry.isYou ? 8 : 0,
                paddingHorizontal: entry.isYou ? 8 : 0,
                marginHorizontal: entry.isYou ? -8 : 0,
              }}
            >
              <Text style={{ width: 50, color: entry.isYou ? COLORS.blue : COLORS.text, fontWeight: '800', fontSize: 15 }}>
                #{entry.rank}
              </Text>
              <Text style={{ flex: 1, color: entry.isYou ? COLORS.blue : COLORS.text, fontWeight: entry.isYou ? '800' : '700' }}>
                {entry.name}
              </Text>
              <Text style={{ width: 70, color: COLORS.text, fontWeight: '800', textAlign: 'right' }}>{entry.solved}</Text>
              <Text style={{ width: 70, color: COLORS.green, fontWeight: '800', textAlign: 'right' }}>🔥 {entry.streak}d</Text>
            </View>
          ))}
        </View>
      </Card>

      <Footer styles={styles} />
    </ScreenShell>
  );
}