const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8001').replace(/\/$/, '');
const TOKEN_KEY = 'aprenda_sinais_access_token';
let onUnauthorized = () => {};

export class ApiError extends Error {
  constructor(message, { status, code, details } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function getAccessToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function apiUrl(path) {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function setAccessToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAccessToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function registerUnauthorizedHandler(handler) {
  onUnauthorized = typeof handler === 'function' ? handler : () => {};
}

export async function apiRequest(path, { body, headers, ...options } = {}) {
  let response;
  try {
    const token = getAccessToken();
    response = await fetch(`${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`, {
      ...options,
      headers: {
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch (error) {
    throw new ApiError('Não foi possível conectar à API. Confira se o backend está iniciado.', {
      code: 'NETWORK_ERROR', details: error,
    });
  }

  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : await response.text().catch(() => '');

  if (!response.ok) {
    const errorPayload = payload && typeof payload === 'object' ? payload.error : null;
    const validationMessage = payload?.detail;
    if (response.status === 401 && token) {
      clearAccessToken();
      onUnauthorized();
    }
    throw new ApiError(
      errorPayload?.message || (typeof validationMessage === 'string' ? validationMessage : null) || `A solicitação falhou (${response.status}).`,
      { status: response.status, code: errorPayload?.code, details: errorPayload?.details || validationMessage },
    );
  }

  return payload;
}
