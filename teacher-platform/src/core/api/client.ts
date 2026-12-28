import { appConfig } from '@/core/config/appConfig';

/** Shared fetch client for backend calls. The session lives in an HttpOnly cookie, not browser storage. */

export class ApiError extends Error {
  constructor(public readonly errors: string[], public readonly status: number) {
    super(errors.join(' '));
  }
}

let csrfToken = '';
let unauthorizedHandler: (() => void) | null = null;

export function setCsrfToken(token: string): void {
  csrfToken = token;
}

export function getCsrfToken(): string {
  return csrfToken;
}

export function setUnauthorizedHandler(handler: (() => void) | null): void {
  unauthorizedHandler = handler;
}

function apiUrl(path: string): string {
  const base = appConfig.apiBaseUrl.replace(/\/$/, '');
  return `${base}${path}`;
}

async function parseError(response: Response): Promise<ApiError> {
  let errors: string[] = [`Request failed (${response.status}).`];
  try {
    const data = (await response.json()) as { detail?: { errors?: string[] } | string };
    if (data?.detail && typeof data.detail === 'object' && Array.isArray(data.detail.errors)) {
      errors = data.detail.errors;
    } else if (typeof data?.detail === 'string') {
      errors = [data.detail];
    }
  } catch {
    // Keep the generic status message.
  }
  return new ApiError(errors, response.status);
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? 'GET').toUpperCase();
  const headers = new Headers(init.headers);
  if (init.body !== undefined && !(init.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && csrfToken) {
    headers.set('X-CSRF-Token', csrfToken);
  }
  let response: Response;
  try {
    response = await fetch(apiUrl(path), {
      ...init,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new ApiError(['Cannot reach the English backend. Start it with backend/serve.py.'], 0);
  }
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/api/auth/login') && path !== '/api/auth/teacher/register') {
      csrfToken = '';
      unauthorizedHandler?.();
    }
    throw await parseError(response);
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
