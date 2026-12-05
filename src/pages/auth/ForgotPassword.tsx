import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2, Mail, Send } from 'lucide-react';
import { emailIsValid } from './validation';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Email is required.');
      return;
    }
    if (!emailIsValid(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  const handleStartOver = () => {
    setSent(false);
    setEmail('');
    setError('');
  };

  return (
    <div className="w-full" data-testid="forgot-password-page">
      <button
        type="button"
        onClick={() => navigate('/authentication-lab/login')}
        data-testid="forgot-back-to-login"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Sign In
      </button>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">Reset your password</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          This is a demo form. No email is actually sent – the confirmation below is simulated
          locally.
        </p>

        {sent ? (
          <div
            className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-800"
            data-testid="forgot-success"
            role="status"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <div>
              <p className="font-semibold">Demo reset link generated</p>
              <p className="mt-0.5">
                In a real application, a password reset link would now be emailed to{' '}
                <span className="font-semibold">{email.trim()}</span>.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                data-testid="forgot-error"
                role="alert"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <div>
              <label htmlFor="forgot-email" className="block text-sm font-medium text-slate-700">
                Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="forgot-email"
                  data-testid="forgot-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'forgot-error' : undefined}
                  className="block w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <button
              type="submit"
              data-testid="forgot-submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <Send className="h-4 w-4" />
              Send Reset Link
            </button>
          </form>
        )}

        {sent && (
          <div className="mt-6 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/authentication-lab/login"
              data-testid="forgot-login-link"
              className="font-semibold text-blue-600 hover:underline"
            >
              Return to Sign In
            </Link>
            <button
              type="button"
              onClick={handleStartOver}
              data-testid="forgot-reset"
              className="text-left font-medium text-slate-500 hover:text-slate-700 sm:text-right"
            >
              Use a different email
            </button>
          </div>
        )}

        {!sent && (
          <p className="mt-6 text-center text-sm text-slate-500">
            Remembered it?{' '}
            <Link to="/authentication-lab/login" className="font-semibold text-blue-600 hover:underline">
              Sign in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
