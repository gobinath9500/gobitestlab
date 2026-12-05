import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Construction, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface PlaceholderPageProps {
  icon: LucideIcon;
  title: string;
  description: string;
  testId: string;
  plannedFeatures: string[];
}

export default function PlaceholderPage({
  icon: Icon,
  title,
  description,
  testId,
  plannedFeatures,
}: PlaceholderPageProps) {
  return (
    <div data-testid={testId}>
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-blue-600">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 via-violet-50 to-white px-6 py-8 sm:px-10 sm:py-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-500 shadow-sm">
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                {description}
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200">
            <Construction className="h-3.5 w-3.5" />
            Coming in a future phase
          </div>

          <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Planned practice scenarios
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {plannedFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm leading-relaxed text-slate-700">
            This page is a placeholder reserved for future implementation. The route, navigation and
            page structure are already in place, so automation scripts can target a stable URL while
            the interactive scenarios are built in a later phase.
          </div>

          <Link
            to="/"
            data-testid={`${testId}-back-link`}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
