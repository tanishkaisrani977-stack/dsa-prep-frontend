import React from 'react';
import PropTypes from 'prop-types';

import { LoadingState } from './common/LoadingState';
import { useAuthContext } from '../context/AuthContext';
import { PROTECTED_ROUTES } from '../constants/routes';

/**
 * ProtectedRoute wrapper that checks authentication status.
 * If user is not authenticated, redirects to Landing page.
 * If auth is still loading, shows a loading state.
 */
export function ProtectedRoute({ children, routeName }) {
  const { isAuthenticated, isAuthReady } = useAuthContext();

  if (!isAuthReady) {
    return <LoadingState message="Checking authentication..." />;
  }

  // If route is protected but user isn't authenticated, show login prompt
  if (PROTECTED_ROUTES.includes(routeName) && !isAuthenticated) {
    return (
      <LoadingState
        message="Please sign in to access this page."
        size="large"
      />
    );
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  routeName: PropTypes.string,
};