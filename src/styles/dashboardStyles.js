/**
 * Dashboard styles — composes all modular style files into a single object.
 * This maintains backward compatibility with all existing components
 * while allowing individual style modules to be used independently.
 */

import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

import { COLORS, SHADOW } from '../theme';
import { RESPONSIVE_BREAKPOINT } from '../constants/app';
import { createLayoutStyles } from './layoutStyles';
import { createHeaderStyles } from './headerStyles';
import { createCardStyles } from './cardStyles';
import { createProgressStyles } from './progressStyles';
import { createTableStyles } from './tableStyles';
import { createSidebarStyles } from './sidebarStyles';
import { createHeroStyles } from './heroStyles';
import { createToolbarStyles } from './toolbarStyles';
import { createTopicStyles } from './topicStyles';

export function createDashboardStyles(isCompact) {
  return {
    // Layout
    ...createLayoutStyles(isCompact),
    // Header
    ...createHeaderStyles(isCompact),
    // Hero
    ...createHeroStyles(isCompact),
    // Cards
    ...createCardStyles(isCompact),
    // Progress
    ...createProgressStyles(isCompact),
    // Tables
    ...createTableStyles(isCompact),
    // Sidebar
    ...createSidebarStyles(isCompact),
    // Toolbar
    ...createToolbarStyles(isCompact),
    // Topic
    ...createTopicStyles(isCompact),

    // Completion card (lives in hero but needs progress styles too)
    completionCard: {
      width: isCompact ? '100%' : 350,
      backgroundColor: COLORS.card,
      borderRadius: 16,
      padding: 22,
      gap: 18,
      borderWidth: 1,
      borderColor: COLORS.line,
      ...SHADOW,
    },

    // Empty state
    emptyState: {
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.line,
      borderRadius: 16,
      padding: 28,
      alignItems: 'center',
      gap: 8,
    },
    emptyTitle: { color: COLORS.text, fontSize: 16, fontWeight: '800' },
    emptyText: { color: COLORS.muted, fontSize: 14, textAlign: 'center', lineHeight: 22 },
  };
}

export function useDashboardStyles() {
  const { width } = useWindowDimensions();
  const isCompact = width < RESPONSIVE_BREAKPOINT;

  return useMemo(() => createDashboardStyles(isCompact), [isCompact]);
}