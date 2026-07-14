import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';

import { NAV_ITEMS, ROUTES } from '../constants/routes';
import { APP_NAME, GET_STARTED_LABEL } from '../constants/app';

export function Header({ styles, navigation, activeRoute = ROUTES.DASHBOARD }) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo} accessibilityRole="header">
        {APP_NAME}
      </Text>
      <View style={styles.nav} accessibilityRole="tablist">
        {NAV_ITEMS.map((item) => (
          <TouchableOpacity
            key={item.route}
            onPress={() => navigation.navigate(item.route)}
            accessibilityRole="tab"
            accessibilityLabel={`Navigate to ${item.label}`}
            accessibilityState={{ selected: activeRoute === item.route }}
          >
            <Text style={[styles.navItem, activeRoute === item.route && styles.navActive]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity
        style={styles.primarySmall}
        onPress={() => navigation.navigate(ROUTES.DASHBOARD)}
        accessibilityRole="button"
        accessibilityLabel="Get started on dashboard"
      >
        <Text style={styles.primarySmallText}>{GET_STARTED_LABEL}</Text>
      </TouchableOpacity>
    </View>
  );
}

Header.propTypes = {
  styles: PropTypes.object.isRequired,
  navigation: PropTypes.object.isRequired,
  activeRoute: PropTypes.string,
};