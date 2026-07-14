import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

export function EmptyState({ title = 'Nothing here', message = '', icon = '○' }) {
  return (
    <View
      style={{
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.line,
        borderRadius: 16,
        padding: 28,
        alignItems: 'center',
        gap: 8,
      }}
      accessibilityLabel={title}
    >
      <Text style={{ fontSize: 32, color: COLORS.muted }}>{icon}</Text>
      <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: '800' }}>{title}</Text>
      {message ? (
        <Text style={{ color: COLORS.muted, fontSize: 14, textAlign: 'center', lineHeight: 22 }}>
          {message}
        </Text>
      ) : null}
    </View>
  );
}

EmptyState.propTypes = {
  title: PropTypes.string,
  message: PropTypes.string,
  icon: PropTypes.string,
};