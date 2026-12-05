import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import { emailIsValid, passwordIsValid } from './validation';

interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
  terms?: string;
}

interface FieldTestIds {
  name: string;
  email: string;
  password: string;
  confirm: string;
  terms: string;
}

const FIELD_TEST_IDS: FieldTestIds = {
  name: 'register-name',
  email: 'register-email',
  password: 'register-password',
  confirm: 'register-confirm-password',
  terms: 'register-terms',
};

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [createdAccount, setCreatedAccount] = useState<{ name: string; email: string } | null>(
    null
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};
    if (!name.trim()) nextErrors.name = 'Full name is required.';
    if (!email.trim()) nextErrors.email = 'Email is required.';
    else if (!emailIsValid(email)) nextErrors.email = 'Please enter a valid email address.';
    if (!password) nextErrors.password = 'Password is required.';
    else if (!passwordIsValid(password))
      nextErrors.password =
        'Password must be at least 8 characters and include uppercase, lowercase, a number and a special character.';
    if (!confirm) nextErrors.confirm = 'Please confirm your password.';
    else if (confirm !== password) nextErrors.confirm = 'Passwords do not match.';
    if (!terms) nextErrors.terms = 'You must accept the terms and conditions.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setCreatedAccount({ name: name.trim(), email: email.trim() });
  };

  const handleStartOver = () => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirm('');
    setTerms(false);
    setErrors({});
    setCreatedAccount(null);
  };

  const inputClass = (hasError: boolean) =>
    [
      'block w-full rounded-lg border py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2',
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100',
    ].join(' ');

  const fieldError = (id: keyof FieldErrors) =>
    errors[id] ? (
      <p
        id={`register-${id}-error`}
        data-testid={`register-${id}-error`}
        className="mt-1.5 text-xs font-medium text-red-600"
        role="alert"
      >
        {errors[id]}
      </p>
    ) : null;

  if (createdAccount) {
    return (
      <div className="w-full" data-testid="register-page">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div
            className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-800"
            data-testid="register-success"
            role="status"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
            <div>
              <p className="font-semibold">Demo account created</p>
              <p className="mt-0.5">
                Welcome, {createdAccount.name}! In a real application the account{' '}
                <span className="font-semibold">{createdAccount.email}</span> would now be saved on
                a server. This demo does not store any user data.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/authentication-lab/login"
              data-testid="register-success-login-link"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <LogIn className="h-4 w-4" />
              Continue to Sign In
            </Link>
            <button
              type="button"
              onClick={handleStartOver}
              data-testid="register-success-reset"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Create another demo account
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Note: this demo registration does not create login credentials. Only the published demo
            account can sign in.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full" data-testid="register-page">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create account</h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Demo registration only – nothing is saved and no email is sent.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {Object.keys(errors).length > 0 && (
            <div
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              data-testid="register-error-summary"
              role="alert"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              Please fix the highlighted fields below.
            </div>
          )}

          <div>
            <label htmlFor="register-name" className="block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-name"
                data-testid={FIELD_TEST_IDS.name}
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'register-name-error' : undefined}
                className={inputClass(Boolean(errors.name))}
              />
            </div>
            {fieldError('name')}
          </div>

          <div>
            <label htmlFor="register-email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-email"
                data-testid={FIELD_TEST_IDS.email}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'register-email-error' : undefined}
                className={inputClass(Boolean(errors.email))}
              />
            </div>
            {fieldError('email')}
          </div>

          <div>
            <label htmlFor="register-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-password"
                data-testid={FIELD_TEST_IDS.password}
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="8+ chars, upper, lower, number, special"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'register-password-error' : undefined}
                className={[inputClass(Boolean(errors.password)), 'pr-11'].join(' ')}
              />
              <button
                type="button"
                data-testid="register-toggle-password"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {fieldError('password')}
          </div>

          <div>
            <label
              htmlFor="register-confirm"
              className="block text-sm font-medium text-slate-700"
            >
              Confirm Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="register-confirm"
                data-testid={FIELD_TEST_IDS.confirm}
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Re-enter your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                aria-invalid={Boolean(errors.confirm)}
                aria-describedby={errors.confirm ? 'register-confirm-error' : undefined}
                className={inputClass(Boolean(errors.confirm))}
              />
            </div>
            {fieldError('confirm')}
          </div>

          <div>
            <label
              className="flex items-start gap-2 text-sm text-slate-600"
              htmlFor="register-terms"
            >
              <input
                id="register-terms"
                data-testid={FIELD_TEST_IDS.terms}
                type="checkbox"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                aria-describedby={errors.terms ? 'register-terms-error' : undefined}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              I accept the Terms and Conditions and understand this is a practice environment.
            </label>
            {fieldError('terms')}
          </div>

          <button
            type="submit"
            data-testid="register-button"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <UserPlus className="h-4 w-4" />
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link
            to="/authentication-lab/login"
            data-testid="register-login-link"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
