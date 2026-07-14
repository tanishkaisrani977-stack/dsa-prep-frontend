import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

const DIFFICULTY_COLORS = {
  Easy: COLORS.green,
  Medium: COLORS.yellow,
  Hard: COLORS.red,
};

export function Difficulty({ value, styles }) {
  const color = DIFFICULTY_COLORS[value] || COLORS.muted;

  return (
    <View style={[styles.difficulty, { backgroundColor: `${color}22` }]}>
      <Text style={[styles.difficultyText, { color }]}>{value}</Text>
    </View>
  );
}

Difficulty.propTypes = {
  value: PropTypes.oneOf(['Easy', 'Medium', 'Hard']).isRequired,
  styles: PropTypes.object.isRequired,
};