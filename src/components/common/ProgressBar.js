import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

export function ProgressBar({ percent, height = 7, color = COLORS.blue, showLabel = false, trackColor = '#E9EEFF' }) {
  const clampedPercent = Math.max(0, Math.min(100, percent || 0));

  return (
    <View style={{ gap: showLabel ? 6 : 0 }}>
      {showLabel ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: COLORS.text, fontSize: 13, fontWeight: '700' }}>Progress</Text>
          <Text style={{ color, fontSize: 13, fontWeight: '800' }}>{clampedPercent}%</Text>
        </View>
      ) : null}
      <View
        style={{
          height,
          borderRadius: 8,
          backgroundColor: trackColor,
          overflow: 'hidden',
        }}
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: clampedPercent }}
        accessibilityLabel={`${clampedPercent} percent complete`}
      >
        <View
          style={{
            height: '100%',
            width: `${clampedPercent}%`,
            borderRadius: 8,
            backgroundColor: color,
            transition: 'width 0.3s ease',
          }}
        />
      </View>
    </View>
  );
}

ProgressBar.propTypes = {
  percent: PropTypes.number.isRequired,
  height: PropTypes.number,
  color: PropTypes.string,
  showLabel: PropTypes.bool,
  trackColor: PropTypes.string,
};