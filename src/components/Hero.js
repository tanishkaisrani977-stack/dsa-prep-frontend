import React from 'react';
import { Text, View } from 'react-native';
import { COLORS } from '../theme';

function Legend({ color, label, value, styles }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{value} {label}</Text>
    </View>
  );
}

export function Hero({ solved, total, styles }) {
  const percent = Math.round((solved / total) * 100);

  return (
    <View style={styles.heroGrid}>
      <View style={styles.heroCopy}>
        <View style={styles.metaRow}>
          <Text style={styles.badge}>LEVEL: ADVANCED</Text>
          <Text style={styles.metaText}>Updated from your PRD roadmap</Text>
        </View>
        <Text style={styles.title}>Master DSA from A to Z</Text>
        <Text style={styles.lead}>
          Structured roadmap, topic-wise question bank, revision notes, contest tracking,
          daily practice goals, and AI interview preparation for coding rounds.
        </Text>
      </View>

      <View style={styles.completionCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Global Completion</Text>
          <Text style={styles.percentText}>{percent}%</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${percent}%` }]} />
        </View>
        <View style={styles.legendRow}>
          <Legend color={COLORS.green} label="Easy" value="42" styles={styles} />
          <Legend color={COLORS.yellow} label="Medium" value="38" styles={styles} />
          <Legend color={COLORS.red} label="Hard" value="22" styles={styles} />
        </View>
      </View>
    </View>
  );
}
