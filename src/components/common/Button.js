import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

const VARIANT_STYLES = {
  primary: {
    backgroundColor: COLORS.blue,
    textColor: '#fff',
    borderColor: COLORS.blue,
  },
  secondary: {
    backgroundColor: COLORS.blueSoft,
    textColor: COLORS.blue,
    borderColor: COLORS.blueSoft,
  },
  outline: {
    backgroundColor: 'transparent',
    textColor: COLORS.blue,
    borderColor: COLORS.blue,
  },
  ghost: {
    backgroundColor: 'transparent',
    textColor: COLORS.muted,
    borderColor: 'transparent',
  },
  danger: {
    backgroundColor: COLORS.red,
    textColor: '#fff',
    borderColor: COLORS.red,
  },
};

const SIZE_STYLES = {
  sm: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 18, fontSize: 13 },
  md: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 22, fontSize: 15 },
  lg: { paddingVertical: 16, paddingHorizontal: 32, borderRadius: 26, fontSize: 17 },
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
  accessibilityLabel,
  style,
}) {
  const variantStyle = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
  const sizeStyle = SIZE_STYLES[size] || SIZE_STYLES.md;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      accessibilityState={{ disabled: disabled || loading }}
      style={[
        {
          backgroundColor: variantStyle.backgroundColor,
          borderWidth: variant === 'ghost' ? 0 : 1.5,
          borderColor: variantStyle.borderColor,
          borderRadius: sizeStyle.borderRadius,
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          opacity: disabled ? 0.5 : 1,
        },
        fullWidth ? { width: '100%' } : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={variantStyle.textColor} />
      ) : (
        <>
          {icon ? <Text style={{ fontSize: sizeStyle.fontSize }}>{icon}</Text> : null}
          <Text
            style={{
              color: variantStyle.textColor,
              fontWeight: '800',
              fontSize: sizeStyle.fontSize,
            }}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

Button.propTypes = {
  title: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost', 'danger']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  fullWidth: PropTypes.bool,
  icon: PropTypes.string,
  accessibilityLabel: PropTypes.string,
  style: PropTypes.object,
};