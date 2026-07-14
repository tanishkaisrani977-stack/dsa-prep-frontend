import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { useProgress } from '../hooks/useProgress';
import { COLORS } from '../theme';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const progress = useProgress();

  if (!progress.isReady) {
    return (
      <View
        style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.bg }}
        accessibilityLabel="Loading your progress"
      >
        <ActivityIndicator size="large" color={COLORS.blue} />
      </View>
    );
  }

  return <ProgressContext.Provider value={progress}>{children}</ProgressContext.Provider>;
}

export function useProgressContext() {
  const context = useContext(ProgressContext);

  if (!context) {
    throw new Error('useProgressContext must be used within ProgressProvider');
  }

  return context;
}
