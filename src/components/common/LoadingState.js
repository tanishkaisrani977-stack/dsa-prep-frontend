import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

export function LoadingState({ message = 'Loading...', size = 'large', color = COLORS.blue }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.bg,
        padding: 40,
        gap: 16,
      }}
      accessibilityLabel={message}
      accessibilityRole="progressbar"
    >
      <ActivityIndicator size={size} color={color} />
      <Text style={{ color: COLORS.muted, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>
        {message}
      </Text>
    </View>
  );
}

LoadingState.propTypes = {
  message: PropTypes.string,
  size: PropTypes.oneOf(['small', 'large']),
  color: PropTypes.string,
};