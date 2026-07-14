import React from 'react';

import { ErrorBoundary, ToastProvider } from './src/components/common';
import { ProgressProvider } from './src/context/ProgressContext';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <ProgressProvider>
          <AppNavigator />
        </ProgressProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}