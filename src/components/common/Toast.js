import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

const VARIANT_STYLES = {
  success: { backgroundColor: COLORS.green, icon: '✓' },
  error: { backgroundColor: COLORS.red, icon: '⚠' },
  info: { backgroundColor: COLORS.blue, icon: 'ℹ' },
  warning: { backgroundColor: COLORS.yellow, icon: '!' },
};

let toastRef = null;

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-20)).current;
  const timerRef = useRef(null);

  const show = useCallback(
    (message, variant = 'info', duration = 3000) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      setToast({ message, variant, duration });

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();

      timerRef.current = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: -20,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setToast(null);
        });
      }, duration);
    },
    [opacity, translateY]
  );

  useEffect(() => {
    toastRef = { show };
    return () => {
      toastRef = null;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [show]);

  const variantStyle = toast ? VARIANT_STYLES[toast.variant] || VARIANT_STYLES.info : VARIANT_STYLES.info;

  return (
    <>
      {children}
      {toast ? (
        <Animated.View
          style={{
            position: 'absolute',
            top: 60,
            left: 24,
            right: 24,
            backgroundColor: variantStyle.backgroundColor,
            borderRadius: 14,
            paddingVertical: 14,
            paddingHorizontal: 20,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            opacity,
            transform: [{ translateY }],
            zIndex: 9999,
            elevation: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
          }}
          accessibilityRole="alert"
          accessibilityLabel={toast.message}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>{variantStyle.icon}</Text>
          <Text style={{ color: '#fff', fontSize: 14, fontWeight: '600', flex: 1 }}>{toast.message}</Text>
          <TouchableOpacity
            onPress={() => {
              if (timerRef.current) clearTimeout(timerRef.current);
              Animated.parallel([
                Animated.timing(opacity, { toValue: 0, duration: 150, useNativeDriver: true }),
                Animated.timing(translateY, { toValue: -20, duration: 150, useNativeDriver: true }),
              ]).start(() => setToast(null));
            }}
            accessibilityRole="button"
            accessibilityLabel="Dismiss notification"
          >
            <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', opacity: 0.8 }}>✕</Text>
          </TouchableOpacity>
        </Animated.View>
      ) : null}
    </>
  );
}

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

/**
 * Show a toast notification.
 * @param {string} message - The message to display.
 * @param {'success'|'error'|'info'|'warning'} variant - The toast variant.
 * @param {number} duration - Duration in ms before auto-dismiss.
 */
export function showToast(message, variant = 'info', duration = 3000) {
  if (toastRef) {
    toastRef.show(message, variant, duration);
  }
}