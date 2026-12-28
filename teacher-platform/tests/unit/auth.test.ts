import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, getCsrfToken, setCsrfToken, setUnauthorizedHandler } from '@/core/api/client';
import { getSession, login, logout, registerTeacher } from '@/core/auth/api';

function sessionResponse(role: 'teacher' | 'student' = 'teacher', csrf = 'csrf-1'): Response {
  return new Response(
    JSON.stringify({
      user: { id: 'teacher-1', role, display_name: 'Maya Teacher', login: 'maya@example.com' },
      csrf_token: csrf,
    }),
    { status: 200 },
  );
}

describe('teacher auth API client', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    setCsrfToken('');
    setUnauthorizedHandler(null);
  });

  it('registers a teacher, stores the CSRF token and maps the user', async () => {
    const fetchMock = vi.fn(async () => sessionResponse());
    vi.stubGlobal('fetch', fetchMock);
    const session = await registerTeacher('Maya Teacher', 'maya@example.com', 'StrongPass123');
    expect(session.user).toEqual({
      id: 'teacher-1',
      role: 'teacher',
      displayName: 'Maya Teacher',
      login: 'maya@example.com',
    });
    expect(getCsrfToken()).toBe('csrf-1');
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe('/api/auth/teacher/register');
    expect(init.method).toBe('POST');
    expect(init.credentials).toBe('include');
    expect(JSON.parse(String(init.body))).toEqual({
      display_name: 'Maya Teacher',
      email: 'maya@example.com',
      password: 'StrongPass123',
    });
  });

  it('signs in and sends CSRF on a later protected write', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(sessionResponse('teacher', 'csrf-login'))
      .mockResolvedValueOnce(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    vi.stubGlobal('fetch', fetchMock);
    const session = await login('maya@example.com', 'StrongPass123');
    expect(session.user.role).toBe('teacher');
    expect(getCsrfToken()).toBe('csrf-login');
    expect(JSON.parse(String((fetchMock.mock.calls[0]![1] as RequestInit).body))).toEqual({
      login: 'maya@example.com',
      password: 'StrongPass123',
    });

    await logout();
    const logoutInit = fetchMock.mock.calls[1]![1] as RequestInit;
    expect(new Headers(logoutInit.headers).get('X-CSRF-Token')).toBe('csrf-login');
    expect(getCsrfToken()).toBe('');
  });

  it('calls the unauthorized handler on 401 except for login failures', async () => {
    const handler = vi.fn();
    setUnauthorizedHandler(handler);
    setCsrfToken('old-csrf');
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ detail: { errors: ['Invalid login or password.'] } }), { status: 401 })),
    );
    await expect(login('maya@example.com', 'wrong')).rejects.toMatchObject({
      status: 401,
      errors: ['Invalid login or password.'],
    });
    expect(handler).not.toHaveBeenCalled();
    expect(getCsrfToken()).toBe('old-csrf');

    await expect(getSession()).rejects.toBeInstanceOf(ApiError);
    expect(handler).toHaveBeenCalledTimes(1);
    expect(getCsrfToken()).toBe('');
  });

  it('maps auth errors from the backend', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(JSON.stringify({ detail: { errors: ['An account with this email already exists.'] } }), { status: 409 })),
    );
    await expect(registerTeacher('Maya', 'maya@example.com', 'StrongPass123')).rejects.toMatchObject({
      status: 409,
      errors: ['An account with this email already exists.'],
    });
  });
});
