import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS, SHADOW } from '../../theme';

export function Card({ children, title, subtitle, style, variant = 'default', padded = true }) {
  const variantStyles = {
    default: {
      backgroundColor: COLORS.card,
      borderColor: COLORS.line,
    },
    elevated: {
      backgroundColor: COLORS.card,
      borderColor: COLORS.line,
      ...SHADOW,
    },
    ink: {
      backgroundColor: COLORS.ink,
      borderColor: COLORS.ink,
    },
    ghost: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
    },
  };

  const variantStyle = variantStyles[variant] || variantStyles.default;

  return (
    <View
      style={[
        {
          backgroundColor: variantStyle.backgroundColor,
          borderWidth: variant === 'ghost' ? 0 : 1,
          borderColor: variantStyle.borderColor,
          borderRadius: 16,
          ...(variantStyle.boxShadow ? { boxShadow: variantStyle.boxShadow } : {}),
          overflow: 'hidden',
        },
        padded ? { padding: 22 } : null,
        style,
      ]}
      accessibilityRole="none"
    >
      {title ? (
        <View style={{ marginBottom: subtitle ? 4 : 12 }}>
          <Text style={{ color: COLORS.text, fontSize: 16, fontWeight: '800' }}>{title}</Text>
          {subtitle ? (
            <Text style={{ color: COLORS.muted, fontSize: 13, marginTop: 4, fontWeight: '600' }}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

Card.propTypes = {
  children: PropTypes.node,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  style: PropTypes.object,
  variant: PropTypes.oneOf(['default', 'elevated', 'ink', 'ghost']),
  padded: PropTypes.bool,
};