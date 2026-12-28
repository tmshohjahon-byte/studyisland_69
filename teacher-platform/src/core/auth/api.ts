import { apiRequest, setCsrfToken } from '@/core/api/client';

export interface AuthUser {
  id: string;
  role: 'teacher' | 'student';
  displayName: string;
  login: string;
}

export interface AuthSession {
  user: AuthUser;
  csrfToken: string;
}

interface ApiAuthUser {
  id: string;
  role: 'teacher' | 'student';
  display_name: string;
  login: string;
}

interface ApiSession {
  user: ApiAuthUser;
  csrf_token: string;
}

function mapSession(raw: ApiSession): AuthSession {
  return {
    user: {
      id: raw.user.id,
      role: raw.user.role,
      displayName: raw.user.display_name,
      login: raw.user.login,
    },
    csrfToken: raw.csrf_token,
  };
}

async function acceptSession(path: string, body: Record<string, string>): Promise<AuthSession> {
  const raw = await apiRequest<ApiSession>(path, { method: 'POST', body: JSON.stringify(body) });
  const session = mapSession(raw);
  setCsrfToken(session.csrfToken);
  return session;
}

export async function getSession(): Promise<AuthSession> {
  const raw = await apiRequest<ApiSession>('/api/auth/me');
  const session = mapSession(raw);
  setCsrfToken(session.csrfToken);
  return session;
}

export function registerTeacher(displayName: string, email: string, password: string): Promise<AuthSession> {
  return acceptSession('/api/auth/teacher/register', {
    display_name: displayName,
    email,
    password,
  });
}

export function login(loginName: string, password: string): Promise<AuthSession> {
  return acceptSession('/api/auth/login', { login: loginName, password });
}

export async function logout(): Promise<void> {
  try {
    await apiRequest<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  } finally {
    setCsrfToken('');
  }
}
