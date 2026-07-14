import React from 'react';
import { Text, View } from 'react-native';

import { Button, Card, ProgressBar } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { useProgressContext } from '../context/ProgressContext';
import { COLORS } from '../theme';

export function ProfileScreen() {
  const styles = useDashboardStyles();
  const { solvedCount, questionsWithProgress, completionPercent, difficultyCounts } = useProgressContext();

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Your Profile</Text>
        <Text style={styles.screenSubtitle}>Track your progress, achievements, and personal stats.</Text>
      </View>

      <Card title="Progress Overview" variant="elevated">
        <ProgressBar percent={completionPercent} showLabel height={10} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 16 }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.blue }}>{solvedCount}</Text>
            <Text style={{ fontSize: 12, color: COLORS.muted, fontWeight: '700' }}>Solved</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.green }}>{difficultyCounts.Easy || 0}</Text>
            <Text style={{ fontSize: 12, color: COLORS.muted, fontWeight: '700' }}>Easy</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.yellow }}>{difficultyCounts.Medium || 0}</Text>
            <Text style={{ fontSize: 12, color: COLORS.muted, fontWeight: '700' }}>Medium</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.red }}>{difficultyCounts.Hard || 0}</Text>
            <Text style={{ fontSize: 12, color: COLORS.muted, fontWeight: '700' }}>Hard</Text>
          </View>
        </View>
      </Card>

      <Card title="Account" variant="default">
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: COLORS.muted, fontWeight: '700' }}>Level</Text>
            <Text style={{ color: COLORS.text, fontWeight: '800' }}>Advanced</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: COLORS.muted, fontWeight: '700' }}>Problems Bank</Text>
            <Text style={{ color: COLORS.text, fontWeight: '800' }}>{questionsWithProgress.length}</Text>
          </View>
        </View>
      </Card>

      <Card title="Settings" variant="default">
        <View style={{ gap: 12 }}>
          <Button title="Edit Profile" onPress={() => {}} variant="secondary" fullWidth />
          <Button title="Notification Preferences" onPress={() => {}} variant="ghost" fullWidth />
          <Button title="Sign Out" onPress={() => {}} variant="danger" fullWidth />
        </View>
      </Card>

      <Footer styles={styles} />
    </ScreenShell>
  );
}