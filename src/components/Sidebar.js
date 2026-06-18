import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';

function GoalRing({ value, title, subtitle, color, styles }) {
  return (
    <View style={styles.goalRow}>
      <View style={[styles.ring, { borderColor: color }]}>
        <Text style={styles.ringText}>{value}</Text>
      </View>
      <View>
        <Text style={styles.goalTitle}>{title}</Text>
        <Text style={styles.goalSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

export function Sidebar({ styles }) {
  return (
    <View style={styles.sidebar}>
      <View style={styles.motivationCard}>
        <Text style={styles.quoteMark}>”</Text>
        <Text style={styles.quote}>
          Progress is measured by the challenges you solve today, not the ones you fear tomorrow.
        </Text>
        <Text style={styles.quoteLabel}>DAILY MOTIVATION</Text>
      </View>

      <View style={styles.sideCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Practice Goals</Text>
          <Text style={styles.sideIcon}>⌁</Text>
        </View>
        <GoalRing value="70%" title="Weekly Streak" subtitle="5 days current streak" color={COLORS.green} styles={styles} />
        <GoalRing value="15%" title="Daily Goal" subtitle="3/20 problems solved" color={COLORS.blue} styles={styles} />
      </View>

      <TouchableOpacity style={styles.randomButton}>
        <Text style={styles.randomText}>▣ Pick a Random Problem</Text>
      </TouchableOpacity>

      <View style={styles.sideCardCentered}>
        <Text style={styles.assistIcon}>▤</Text>
        <Text style={styles.assistTitle}>Stuck on a problem?</Text>
        <Text style={styles.assistText}>
          Ask the AI DSA Assistant for hints, complexity help, or a mock interview prompt.
        </Text>
      </View>
    </View>
  );
}
