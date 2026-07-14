import React from 'react';
import { Text, View } from 'react-native';

import { Button, Card, EmptyState } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { COLORS } from '../theme';

const MOCK_CONTESTS = [
  { id: '1', name: 'Weekly Contest 420', platform: 'LeetCode', date: 'Sat, 15 Jul', time: '8:00 PM', status: 'upcoming' },
  { id: '2', name: 'Codeforces Round 920', platform: 'Codeforces', date: 'Sun, 16 Jul', time: '9:30 PM', status: 'upcoming' },
  { id: '3', name: 'Biweekly Contest 138', platform: 'LeetCode', date: 'Sat, 8 Jul', time: '8:00 PM', status: 'completed', rank: 2456 },
];

export function ContestsScreen() {
  const styles = useDashboardStyles();

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Contests</Text>
        <Text style={styles.screenSubtitle}>Track upcoming and past coding contests across platforms.</Text>
      </View>

      {MOCK_CONTESTS.length === 0 ? (
        <EmptyState
          title="No contests found"
          message="Check back later for upcoming coding contests."
          icon="⌁"
        />
      ) : (
        <View style={{ gap: 16 }}>
          {MOCK_CONTESTS.map((contest) => (
            <Card key={contest.id} variant={contest.status === 'upcoming' ? 'elevated' : 'default'}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.text }}>{contest.name}</Text>
                  <Text style={{ fontSize: 12, color: COLORS.muted, fontWeight: '700', marginTop: 2 }}>{contest.platform}</Text>
                </View>
                <Text style={{
                  fontSize: 11,
                  fontWeight: '800',
                  color: contest.status === 'upcoming' ? COLORS.blue : COLORS.muted,
                  backgroundColor: contest.status === 'upcoming' ? COLORS.blueSoft : '#E9ECFA',
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 10,
                  overflow: 'hidden',
                }}>
                  {contest.status === 'upcoming' ? 'UPCOMING' : 'COMPLETED'}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: '#4B5265', fontSize: 13, fontWeight: '600' }}>
                  {contest.date} at {contest.time}
                </Text>
                {contest.status === 'upcoming' ? (
                  <Button title="Register" onPress={() => {}} variant="secondary" size="sm" />
                ) : (
                  <Text style={{ color: COLORS.muted, fontSize: 12, fontWeight: '700' }}>
                    Rank: #{contest.rank}
                  </Text>
                )}
              </View>
            </Card>
          ))}
        </View>
      )}

      <Footer styles={styles} />
    </ScreenShell>
  );
}