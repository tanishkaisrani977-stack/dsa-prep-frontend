import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

const VARIANT_STYLES = {
  info: { backgroundColor: COLORS.blueSoft, textColor: COLORS.blue },
  success: { backgroundColor: `${COLORS.green}22`, textColor: COLORS.green },
  warning: { backgroundColor: `${COLORS.yellow}22`, textColor: COLORS.yellow },
  danger: { backgroundColor: `${COLORS.red}22`, textColor: COLORS.red },
  default: { backgroundColor: '#E9ECFA', textColor: '#4C556B' },
};

export function Badge({ label, variant = 'default', size = 'md' }) {
  const variantStyle = VARIANT_STYLES[variant] || VARIANT_STYLES.default;
  const isSmall = size === 'sm';

  return (
    <View
      style={{
        backgroundColor: variantStyle.backgroundColor,
        paddingHorizontal: isSmall ? 8 : 12,
        paddingVertical: isSmall ? 3 : 5,
        borderRadius: isSmall ? 10 : 14,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          color: variantStyle.textColor,
          fontSize: isSmall ? 10 : 11,
          fontWeight: '800',
          letterSpacing: 0.5,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

Badge.propTypes = {
  label: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['info', 'success', 'warning', 'danger', 'default']),
  size: PropTypes.oneOf(['sm', 'md']),
};