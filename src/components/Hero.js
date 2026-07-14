import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../theme';
import { LEVEL_LABEL, LEVEL_SUBTITLE, APP_TAGLINE, APP_DESCRIPTION } from '../constants/app';

function Legend({ color, label, value, styles }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>
        {value} {label}
      </Text>
    </View>
  );
}

Legend.propTypes = {
  color: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  styles: PropTypes.object.isRequired,
};

export function Hero({ solved, total, difficultyCounts, styles }) {
  const percent = total ? Math.round((solved / total) * 100) : 0;

  return (
    <View style={styles.heroGrid}>
      <View style={styles.heroCopy}>
        <View style={styles.metaRow}>
          <Text style={styles.badge}>{LEVEL_LABEL}</Text>
          <Text style={styles.metaText}>{LEVEL_SUBTITLE}</Text>
        </View>
        <Text style={styles.title}>{APP_TAGLINE}</Text>
        <Text style={styles.lead}>{APP_DESCRIPTION}</Text>
      </View>

      <View style={styles.completionCard} accessibilityLabel={`Global completion ${percent} percent`}>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>Global Completion</Text>
          <Text style={styles.percentText}>{percent}%</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${percent}%` }]} />
        </View>
        <View style={styles.legendRow}>
          <Legend color={COLORS.green} label="Easy" value={String(difficultyCounts.Easy || 0)} styles={styles} />
          <Legend color={COLORS.yellow} label="Medium" value={String(difficultyCounts.Medium || 0)} styles={styles} />
          <Legend color={COLORS.red} label="Hard" value={String(difficultyCounts.Hard || 0)} styles={styles} />
        </View>
      </View>
    </View>
  );
}

Hero.propTypes = {
  solved: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
  difficultyCounts: PropTypes.shape({
    Easy: PropTypes.number,
    Medium: PropTypes.number,
    Hard: PropTypes.number,
  }).isRequired,
  styles: PropTypes.object.isRequired,
};