import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  FlaskConical,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth, DEMO_CREDENTIALS } from '@/context/AuthContext';
import { emailIsValid } from './validation';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState('');
  const [successEmail, setSuccessEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    const nextErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) nextErrors.email = 'Email is required.';
    else if (!emailIsValid(trimmedEmail)) nextErrors.email = 'Please enter a valid email address.';
    if (!password) nextErrors.password = 'Password is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = login(trimmedEmail, password, remember);
    if (!result.ok) {
      setSuccessEmail('');
      setFormError(result.error ?? 'Invalid credentials. Please try again.');
      return;
    }
    setSuccessEmail(trimmedEmail);
    navigate('/authentication-lab/welcome');
  };

  const inputClass = (hasError: boolean) =>
    [
      'block w-full rounded-lg border py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2',
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100',
    ].join(' ');

  return (
    <div className="w-full" data-testid="login-page">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <ShieldCheck className="h-4 w-4" />
          Authentication Lab
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">Sign in</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Use the demo credentials below to sign in. No real account is required.
        </p>

        <div
          className="mt-5 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-slate-700"
          data-testid="demo-credentials"
        >
          <p className="font-semibold text-slate-800">Demo credentials</p>
          <p className="mt-1">
            Email: <code className="font-semibold text-blue-700">{DEMO_CREDENTIALS.email}</code>
          </p>
          <p>
            Password:{' '}
            <code className="font-semibold text-blue-700">{DEMO_CREDENTIALS.password}</code>
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {successEmail && (
            <div
              className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              data-testid="login-success"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              Login successful for {successEmail}. Redirecting to your demo welcome page…
            </div>
          )}

          {formError && (
            <div
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              data-testid="login-error"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {formError}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-email"
                data-testid="login-email"
                type="email"
                autoComplete="email"
                placeholder="demo@test.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                className={inputClass(Boolean(errors.email))}
              />
            </div>
            {errors.email && (
              <p id="login-email-error" className="mt-1.5 text-xs font-medium text-red-600" data-testid="login-email-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-password"
                data-testid="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
                className={[inputClass(Boolean(errors.password)), 'pr-11'].join(' ')}
              />
              <button
                type="button"
                data-testid="toggle-password"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p id="login-password-error" className="mt-1.5 text-xs font-medium text-red-600" data-testid="login-password-error" role="alert">
                {errors.password}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-slate-600" htmlFor="remember-me">
              <input
                id="remember-me"
                type="checkbox"
                data-testid="remember-me"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              Remember me
            </label>
            <Link
              to="/authentication-lab/forgot-password"
              data-testid="forgot-password-link"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            data-testid="login-button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link
            to="/authentication-lab/register"
            data-testid="signup-link"
            className="font-semibold text-blue-600 hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
        <FlaskConical className="h-3.5 w-3.5" />
        Demo only – no data leaves your browser.
      </p>
    </div>
  );
}
