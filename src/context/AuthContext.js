import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import { LoadingState } from '../components/common/LoadingState';
import { isAuthenticated, login as authLogin, logout as authLogout, fetchProfile } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function checkAuth() {
      try {
        const authed = await isAuthenticated();
        if (!isMounted) return;

        if (authed) {
          const profile = await fetchProfile();
          if (isMounted) {
            setUser(profile);
          }
        }
      } catch {
        // Not authenticated — that's fine
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setIsAuthReady(true);
        }
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const result = await authLogin(email, password);
    setUser(result.user);
    return result;
  }, []);

  const logout = useCallback(async () => {
    await authLogout();
    setUser(null);
  }, []);

  if (isLoading) {
    return <LoadingState message="Authenticating..." />;
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAuthReady,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useAuthContext() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }

  return context;
}