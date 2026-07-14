import React from 'react';
import { Text, View } from 'react-native';

import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import {
  AI_MENTOR_TITLE,
  AI_MENTOR_TEXT,
  AI_MENTOR_COMING_TITLE,
  AI_MENTOR_COMING_TEXT,
} from '../constants/app';

export function AIMentorScreen() {
  const styles = useDashboardStyles();

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>AI Mentor</Text>
        <Text style={styles.screenSubtitle}>
          Get hints, complexity guidance, and mock interview prompts powered by AI. Full chat arrives in a later
          phase.
        </Text>
      </View>

      <View style={styles.sideCardCentered}>
        <Text style={styles.assistIcon}>▤</Text>
        <Text style={styles.assistTitle}>{AI_MENTOR_TITLE}</Text>
        <Text style={styles.assistText}>{AI_MENTOR_TEXT}</Text>
      </View>

      <View style={styles.sideCard}>
        <Text style={styles.cardTitle}>{AI_MENTOR_COMING_TITLE}</Text>
        <Text style={styles.assistText}>{AI_MENTOR_COMING_TEXT}</Text>
      </View>

      <Footer styles={styles} />
    </ScreenShell>
  );
}