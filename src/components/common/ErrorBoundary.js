import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';

import { COLORS } from '../../theme';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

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
          accessibilityLabel="An error occurred"
          accessibilityRole="alert"
        >
          <Text style={{ fontSize: 40, color: COLORS.red }}>⚠</Text>
          <Text style={{ color: COLORS.text, fontSize: 18, fontWeight: '800', textAlign: 'center' }}>
            Something went wrong
          </Text>
          <Text
            style={{
              color: COLORS.muted,
              fontSize: 14,
              textAlign: 'center',
              lineHeight: 22,
              maxWidth: 400,
            }}
            numberOfLines={3}
          >
            {this.state.error?.message || 'An unexpected error occurred. Please try again.'}
          </Text>
          <TouchableOpacity
            onPress={this.handleRetry}
            style={{
              backgroundColor: COLORS.blue,
              paddingHorizontal: 24,
              paddingVertical: 12,
              borderRadius: 22,
              marginTop: 8,
            }}
            accessibilityRole="button"
            accessibilityLabel="Try again"
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>Try Again</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}

ErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  fallback: PropTypes.node,
};