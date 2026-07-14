import React, { useEffect, useRef } from 'react';
import { Animated, Modal as RNModal, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

export function Modal({ visible, onClose, title, children, animationType = 'fade' }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
    }
  }, [visible, fadeAnim, slideAnim]);

  return (
    <RNModal
      visible={visible}
      transparent
      animationType={animationType}
      onRequestClose={onClose}
      accessibilityViewIsModal
      accessibilityLabel={title || 'Modal'}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 24,
          }}
        >
          <TouchableWithoutFeedback onPress={() => {}}>
            <Animated.View
              style={{
                backgroundColor: COLORS.card,
                borderRadius: 20,
                width: '100%',
                maxWidth: 480,
                maxHeight: '80%',
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                overflow: 'hidden',
              }}
            >
              {title ? (
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingHorizontal: 22,
                    paddingVertical: 18,
                    borderBottomWidth: 1,
                    borderBottomColor: COLORS.line,
                  }}
                >
                  <Text style={{ color: COLORS.text, fontSize: 18, fontWeight: '800' }}>{title}</Text>
                  <TouchableOpacity
                    onPress={onClose}
                    accessibilityRole="button"
                    accessibilityLabel="Close modal"
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Text style={{ color: COLORS.muted, fontSize: 20, fontWeight: '700' }}>✕</Text>
                  </TouchableOpacity>
                </View>
              ) : null}
              <View style={{ padding: 22 }}>{children}</View>
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
}

Modal.propTypes = {
  visible: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  title: PropTypes.string,
  children: PropTypes.node,
  animationType: PropTypes.oneOf(['fade', 'slide', 'none']),
};