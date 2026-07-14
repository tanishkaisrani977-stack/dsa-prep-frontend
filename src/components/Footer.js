import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

import { APP_NAME, FOOTER_TEXT, PRIVACY_POLICY, TERMS_OF_SERVICE, HELP_CENTER } from '../constants/app';

export function Footer({ styles }) {
  return (
    <View style={styles.footer}>
      <View>
        <Text style={styles.footerBrand}>{APP_NAME}</Text>
        <Text style={styles.footerText}>{FOOTER_TEXT}</Text>
      </View>
      <Text style={styles.footerLink} accessibilityRole="link">
        {PRIVACY_POLICY}
      </Text>
      <Text style={styles.footerLink} accessibilityRole="link">
        {TERMS_OF_SERVICE}
      </Text>
      <Text style={styles.footerLink} accessibilityRole="link">
        {HELP_CENTER}
      </Text>
    </View>
  );
}

Footer.propTypes = {
  styles: PropTypes.object.isRequired,
};