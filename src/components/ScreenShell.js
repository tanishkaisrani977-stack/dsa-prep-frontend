import React from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import PropTypes from 'prop-types';

import { Header } from '../components/Header';
import { useDashboardStyles } from '../styles/dashboardStyles';

export function ScreenShell({ children, scrollable = true }) {
  const styles = useDashboardStyles();
  const navigation = useNavigation();
  const route = useRoute();

  const content = scrollable ? (
    <ScrollView contentContainerStyle={styles.page}>{children}</ScrollView>
  ) : (
    <View style={styles.page}>{children}</View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <Header styles={styles} navigation={navigation} activeRoute={route.name} />
      {content}
    </SafeAreaView>
  );
}

ScreenShell.propTypes = {
  children: PropTypes.node.isRequired,
  scrollable: PropTypes.bool,
};