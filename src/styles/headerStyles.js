import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createHeaderStyles(isCompact) {
  return StyleSheet.create({
    header: {
      minHeight: 74,
      backgroundColor: COLORS.card,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.line,
      paddingHorizontal: isCompact ? 18 : 38,
      paddingVertical: isCompact ? 14 : 0,
      alignItems: isCompact ? 'flex-start' : 'center',
      flexDirection: isCompact ? 'column' : 'row',
      gap: isCompact ? 14 : 28,
    },
    logo: { fontSize: 22, fontWeight: '900', color: COLORS.blue },
    nav: { flexDirection: 'row', flexWrap: 'wrap', gap: isCompact ? 14 : 24, flex: isCompact ? 0 : 1 },
    navItem: { color: '#232637', fontSize: 15 },
    navActive: {
      color: COLORS.blue,
      fontWeight: '800',
      borderBottomWidth: 2,
      borderBottomColor: COLORS.blue,
      paddingBottom: 6,
    },
    primarySmall: { backgroundColor: COLORS.blue, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 22 },
    primarySmallText: { color: '#fff', fontWeight: '700' },
  });
}