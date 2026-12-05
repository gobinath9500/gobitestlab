import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, LogOut, PartyPopper, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { LAB_MODULES } from '@/data/modules';

export default function Welcome() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/authentication-lab/login');
  };

  return (
    <div className="w-full" data-testid="welcome-page">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-6 py-10 sm:px-10">
          <div className="flex items-center gap-2 text-sm font-medium text-blue-300">
            <PartyPopper className="h-4 w-4" />
            Login successful
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome, {user?.name ?? 'Demo User'}!
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            You are signed in as <span className="font-semibold text-white">{user?.email}</span>.
            This demo session lives entirely in your browser.
          </p>
        </div>

        <div className="px-6 py-8 sm:px-10">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Session active</p>
              <p className="mt-1 text-sm text-slate-500">
                Use the Log out button to end the session and return to the sign-in form.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <Target className="h-5 w-5 text-violet-500" />
              <p className="mt-3 text-sm font-semibold text-slate-900">Automation hint</p>
              <p className="mt-1 text-sm text-slate-500">
                The logout button carries a stable test id, so scripts can assert the full
                login/logout cycle.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <Sparkles className="h-5 w-5 text-emerald-500" />
              <p className="mt-3 text-sm font-semibold text-slate-900">What next</p>
              <p className="mt-1 text-sm text-slate-500">
                Explore the other labs from the dashboard to plan your next automation exercise.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleLogout}
              data-testid="logout-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Other labs to explore
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {LAB_MODULES.slice(0, 4).map((m) => (
              <Link
                key={m.id}
                to={m.path}
                className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50"
              >
                <m.icon className="h-4 w-4 text-blue-600" />
                {m.title}
                <ArrowRight className="ml-auto h-4 w-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
