/**
 * Base HTTP client for API communication.
 * Wraps fetch with:
 * - Base URL from config
 * - JWT token injection
 * - JSON content type
 * - Unified error handling
 * - Request timeout
 */

import { CONFIG } from '../config';

const DEFAULT_TIMEOUT = 15000; // 15 seconds

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Get the stored auth token.
 * In Phase 1, this returns null (no auth yet).
 * In future phases, this will read from AuthContext/AsyncStorage.
 */
function getAuthToken() {
  // Placeholder for future JWT token retrieval
  return null;
}

/**
 * Make an HTTP request to the API.
 */
async function request(endpoint, options = {}) {
  const {
    method = 'GET',
    body,
    headers = {},
    timeout = DEFAULT_TIMEOUT,
    useMock = CONFIG.ENABLE_MOCK_DATA,
  } = options;

  // If mock data is enabled and mock handler exists, use it
  if (useMock && options.mockHandler) {
    return options.mockHandler();
  }

  const url = `${CONFIG.API_BASE_URL}${endpoint}`;
  const token = getAuthToken();

  const config = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  };

  // Create an AbortController for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  config.signal = controller.signal;

  try {
    const response = await fetch(url, config);
    clearTimeout(timeoutId);

    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch {
        errorData = null;
      }
      throw new ApiError(
        errorData?.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        errorData
      );
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new ApiError('Request timed out', 408, null);
    }

    if (error instanceof ApiError) {
      throw error;
    }

    throw new ApiError(error.message || 'Network error', 0, null);
  }
}

// Convenience methods
export const api = {
  get: (endpoint, options = {}) => request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, body, options = {}) => request(endpoint, { ...options, method: 'POST', body }),
  put: (endpoint, body, options = {}) => request(endpoint, { ...options, method: 'PUT', body }),
  patch: (endpoint, body, options = {}) => request(endpoint, { ...options, method: 'PATCH', body }),
  delete: (endpoint, options = {}) => request(endpoint, { ...options, method: 'DELETE' }),
};

export { ApiError };