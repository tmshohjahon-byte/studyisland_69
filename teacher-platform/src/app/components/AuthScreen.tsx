import { useState, type FormEvent } from 'react';
import { ApiError } from '@/core/api/client';
import { login, registerTeacher, type AuthSession } from '@/core/auth/api';
import { appConfig } from '@/core/config/appConfig';
import { Icon } from '@/app/components/Icon';

interface AuthScreenProps {
  onAuthenticated(session: AuthSession): void;
}

/** Sign-in and registration gate for the Teacher Panel. */
export function AuthScreen({ onAuthenticated }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [loginName, setLoginName] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  function switchMode(next: 'login' | 'register') {
    setMode(next);
    setErrors([]);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors([]);
    setBusy(true);
    try {
      const session = mode === 'register'
        ? await registerTeacher(displayName, loginName, password)
        : await login(loginName, password);
      if (session.user.role !== 'teacher') {
        setErrors(['This sign-in is for teacher accounts. Use the game Tests tab for student accounts.']);
        return;
      }
      setPassword('');
      onAuthenticated(session);
    } catch (error) {
      if (error instanceof ApiError) setErrors(error.errors);
      else setErrors([error instanceof Error ? error.message : 'Sign-in failed.']);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page" data-testid="teacher-auth-screen">
      <div className="auth-card card">
        <div className="auth-brand">
          <span className="brand-mark"><Icon name="island" /></span>
          <div>
            <h1 className="app-title">{appConfig.appName}</h1>
            <p className="app-sub">Sign in with your teacher account to manage classes, tests and results.</p>
          </div>
        </div>
        <div className="auth-mode-row" role="tablist" aria-label="Teacher account">
          <button
            type="button"
            className={`btn btn-small${mode === 'login' ? ' btn-primary' : ''}`}
            onClick={() => switchMode('login')}
            data-testid="teacher-auth-mode-login"
            aria-pressed={mode === 'login'}
          >
            Sign in
          </button>
          <button
            type="button"
            className={`btn btn-small${mode === 'register' ? ' btn-primary' : ''}`}
            onClick={() => switchMode('register')}
            data-testid="teacher-auth-mode-register"
            aria-pressed={mode === 'register'}
          >
            Create teacher account
          </button>
        </div>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          {errors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="teacher-auth-error">
              <ul>
                {errors.map((error, index) => <li key={index}>{error}</li>)}
              </ul>
            </div>
          )}
          {mode === 'register' && (
            <label className="field">
              <span>Your name</span>
              <input
                type="text"
                value={displayName}
                maxLength={100}
                autoComplete="name"
                onChange={(event) => setDisplayName(event.target.value)}
                data-testid="teacher-auth-name"
              />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={loginName}
              maxLength={254}
              autoComplete="username"
              onChange={(event) => setLoginName(event.target.value)}
              data-testid="teacher-auth-login"
            />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              maxLength={128}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              onChange={(event) => setPassword(event.target.value)}
              data-testid="teacher-auth-password"
            />
          </label>
          <p className="field-hint">Passwords need at least 8 characters with a letter and a number. Never share your password.</p>
          <button type="submit" className="btn btn-primary auth-submit" disabled={busy} data-testid="teacher-auth-submit">
            {busy ? 'Please wait...' : mode === 'register' ? 'Create teacher account' : 'Sign in'}
          </button>
        </form>
        <p className="auth-foot">Earlier Teacher Panel tabs stay in this browser. English tests and student accounts are saved on the secure backend.</p>
      </div>
    </div>
  );
}
