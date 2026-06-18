import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export function Header({ styles }) {
  return (
    <View style={styles.header}>
      <Text style={styles.logo}>DSA WARRIOR</Text>
      <View style={styles.nav}>
        {['Roadmap', 'Questions', 'AI Mentor', 'Dashboard'].map((item) => (
          <Text key={item} style={[styles.navItem, item === 'Dashboard' && styles.navActive]}>
            {item}
          </Text>
        ))}
      </View>
      <TouchableOpacity style={styles.primarySmall}>
        <Text style={styles.primarySmallText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
