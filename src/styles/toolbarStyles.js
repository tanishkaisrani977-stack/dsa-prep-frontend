import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createToolbarStyles(isCompact) {
  return StyleSheet.create({
    toolbar: {
      flexDirection: isCompact ? 'column' : 'row',
      justifyContent: 'space-between',
      alignItems: isCompact ? 'stretch' : 'center',
      gap: 18,
      marginBottom: 8,
    },
    tabs: { flexDirection: 'row', alignSelf: 'flex-start', backgroundColor: '#E9ECFA', padding: 5, borderRadius: 10 },
    tabActive: {
      backgroundColor: COLORS.card,
      color: COLORS.blue,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 8,
      fontWeight: '800',
    },
    tab: { color: '#4C556B', paddingHorizontal: 18, paddingVertical: 10, fontWeight: '700' },
    search: {
      minWidth: isCompact ? 0 : 260,
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.line,
      borderRadius: 12,
      paddingHorizontal: 18,
      paddingVertical: 12,
      fontSize: 15,
      color: COLORS.text,
    },
  });
}