/**
 * Auth service — handles authentication operations.
 * In development mode with mock data, simulates auth.
 * In production, makes API calls to the backend.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

import { CONFIG } from '../config';
import { api } from './api';

const ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  PROFILE: '/auth/profile',
  REFRESH_TOKEN: '/auth/refresh',
};

/**
 * Login with email and password.
 */
export async function login(email, password) {
  if (CONFIG.ENABLE_MOCK_DATA) {
    // Simulate login delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock validation
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    const mockUser = {
      id: 'user_1',
      email,
      name: email.split('@')[0],
      avatar: null,
      level: 'Advanced',
      joinedAt: new Date().toISOString(),
    };

    const mockToken = 'mock_jwt_token_' + Date.now();

    await AsyncStorage.setItem(CONFIG.STORAGE_KEYS.AUTH_TOKEN, mockToken);
    await AsyncStorage.setItem(CONFIG.STORAGE_KEYS.USER_PROFILE, JSON.stringify(mockUser));

    return { user: mockUser, token: mockToken };
  }

  return api.post(ENDPOINTS.LOGIN, { email, password });
}

/**
 * Register a new account.
 */
export async function register(name, email, password) {
  if (CONFIG.ENABLE_MOCK_DATA) {
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!name || !email || !password) {
      throw new Error('All fields are required');
    }

    const mockUser = {
      id: 'user_' + Date.now(),
      email,
      name,
      avatar: null,
      level: 'Beginner',
      joinedAt: new Date().toISOString(),
    };

    const mockToken = 'mock_jwt_token_' + Date.now();

    await AsyncStorage.setItem(CONFIG.STORAGE_KEYS.AUTH_TOKEN, mockToken);
    await AsyncStorage.setItem(CONFIG.STORAGE_KEYS.USER_PROFILE, JSON.stringify(mockUser));

    return { user: mockUser, token: mockToken };
  }

  return api.post(ENDPOINTS.REGISTER, { name, email, password });
}

/**
 * Logout the current user.
 */
export async function logout() {
  if (CONFIG.ENABLE_MOCK_DATA) {
    await AsyncStorage.removeItem(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
    await AsyncStorage.removeItem(CONFIG.STORAGE_KEYS.USER_PROFILE);
    return;
  }

  return api.post(ENDPOINTS.LOGOUT);
}

/**
 * Get the current user's profile.
 */
export async function fetchProfile() {
  if (CONFIG.ENABLE_MOCK_DATA) {
    try {
      const stored = await AsyncStorage.getItem(CONFIG.STORAGE_KEYS.USER_PROFILE);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  return api.get(ENDPOINTS.PROFILE);
}

/**
 * Check if user is authenticated (has a stored token).
 */
export async function isAuthenticated() {
  try {
    const token = await AsyncStorage.getItem(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
    return !!token;
  } catch {
    return false;
  }
}

/**
 * Get the stored auth token.
 */
export async function getStoredToken() {
  try {
    return await AsyncStorage.getItem(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
  } catch {
    return null;
  }
}