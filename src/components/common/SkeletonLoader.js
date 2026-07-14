import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

function SkeletonBlock({ width, height, borderRadius = 8, style }) {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width: width || '100%',
          height: height || 16,
          borderRadius,
          backgroundColor: COLORS.line,
          opacity,
        },
        style,
      ]}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
    />
  );
}

SkeletonBlock.propTypes = {
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  height: PropTypes.number,
  borderRadius: PropTypes.number,
  style: PropTypes.object,
};

/**
 * Skeleton loader for text lines.
 */
export function SkeletonText({ lines = 3, lastLineWidth = '60%' }) {
  return (
    <View style={{ gap: 10 }}>
      {Array.from({ length: lines }).map((_, index) => (
        <SkeletonBlock
          key={index}
          width={index === lines - 1 ? lastLineWidth : '100%'}
          height={14}
        />
      ))}
    </View>
  );
}

SkeletonText.propTypes = {
  lines: PropTypes.number,
  lastLineWidth: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

/**
 * Skeleton loader for a card.
 */
export function SkeletonCard({ height = 120 }) {
  return (
    <View
      style={{
        backgroundColor: COLORS.card,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.line,
        padding: 22,
        gap: 14,
      }}
    >
      <SkeletonBlock width="40%" height={16} />
      <SkeletonBlock width="100%" height={12} />
      <SkeletonBlock width="80%" height={12} />
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
        <SkeletonBlock width={60} height={24} borderRadius={12} />
        <SkeletonBlock width={80} height={24} borderRadius={12} />
      </View>
    </View>
  );
}

SkeletonCard.propTypes = {
  height: PropTypes.number,
};

/**
 * Skeleton loader for a table row.
 */
export function SkeletonRow() {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 13,
        gap: 12,
      }}
    >
      <SkeletonBlock width={22} height={22} borderRadius={5} />
      <View style={{ flex: 1, gap: 6 }}>
        <SkeletonBlock width="60%" height={15} />
        <SkeletonBlock width="40%" height={11} />
      </View>
      <SkeletonBlock width={60} height={22} borderRadius={12} />
      <SkeletonBlock width={80} height={11} />
    </View>
  );
}

export { SkeletonBlock };