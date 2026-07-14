import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PropTypes from 'prop-types';

import { ROUTES } from '../constants/routes';
import { COLORS } from '../theme';
import { QUOTE_TEXT, QUOTE_LABEL, RANDOM_PROBLEM_LABEL, AI_ASSISTANT_TITLE, AI_ASSISTANT_TEXT } from '../constants/app';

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

GoalRing.propTypes = {
  value: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  styles: PropTypes.object.isRequired,
};

export function Sidebar({ styles, solvedCount, totalCount, completionPercent, onRandomProblem }) {
  const navigation = useNavigation();

  return (
    <View style={styles.sidebar}>
      <View style={styles.motivationCard}>
        <Text style={styles.quoteMark}>”</Text>
        <Text style={styles.quote}>{QUOTE_TEXT}</Text>
        <Text style={styles.quoteLabel}>{QUOTE_LABEL}</Text>
      </View>

      <View style={styles.sideCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Practice Goals</Text>
          <Text style={styles.sideIcon}>⌁</Text>
        </View>
        <GoalRing
          value={`${completionPercent}%`}
          title="Overall Progress"
          subtitle={`${solvedCount}/${totalCount} problems solved`}
          color={COLORS.green}
          styles={styles}
        />
        <GoalRing
          value={`${solvedCount}`}
          title="Problems Completed"
          subtitle={`${totalCount - solvedCount} remaining in bank`}
          color={COLORS.blue}
          styles={styles}
        />
      </View>

      <TouchableOpacity
        style={styles.randomButton}
        onPress={onRandomProblem}
        accessibilityRole="button"
        accessibilityLabel="Pick a random problem"
      >
        <Text style={styles.randomText}>{RANDOM_PROBLEM_LABEL}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.sideCardCentered}
        onPress={() => navigation.navigate(ROUTES.AI_MENTOR)}
        accessibilityRole="button"
        accessibilityLabel="Open AI mentor"
      >
        <Text style={styles.assistIcon}>▤</Text>
        <Text style={styles.assistTitle}>{AI_ASSISTANT_TITLE}</Text>
        <Text style={styles.assistText}>{AI_ASSISTANT_TEXT}</Text>
      </TouchableOpacity>
    </View>
  );
}

Sidebar.propTypes = {
  styles: PropTypes.object.isRequired,
  solvedCount: PropTypes.number.isRequired,
  totalCount: PropTypes.number.isRequired,
  completionPercent: PropTypes.number.isRequired,
  onRandomProblem: PropTypes.func.isRequired,
};