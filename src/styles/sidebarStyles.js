import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createSidebarStyles(isCompact) {
  return StyleSheet.create({
    quoteMark: { color: '#fff', fontSize: 40, fontWeight: '900' },
    quote: { color: '#fff', fontSize: 21, fontWeight: '900', lineHeight: 30, fontStyle: 'italic' },
    quoteLabel: { color: '#BFD2EA', marginTop: 18, fontSize: 12, fontWeight: '900', letterSpacing: 1 },
    sideIcon: { color: COLORS.blue, fontSize: 20, fontWeight: '900' },
    randomButton: { backgroundColor: COLORS.blue, borderRadius: 16, paddingVertical: 21, alignItems: 'center' },
    randomText: { color: '#fff', fontSize: 17, fontWeight: '800' },
    assistIcon: { color: COLORS.blue, backgroundColor: COLORS.blueSoft, padding: 12, borderRadius: 22, overflow: 'hidden' },
    assistTitle: { color: COLORS.text, fontWeight: '900', fontSize: 15 },
    assistText: { color: '#4B5265', fontSize: 12, lineHeight: 18, textAlign: 'center' },
    chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    chip: { backgroundColor: COLORS.blueSoft, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8 },
    chipText: { color: COLORS.blue, fontWeight: '800', fontSize: 12 },
    revisionListItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#F0F2F8',
    },
    revisionListLabel: { color: COLORS.text, fontSize: 15, fontWeight: '700' },
    revisionListMeta: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
  });
}