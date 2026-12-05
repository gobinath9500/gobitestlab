import { FlaskConical, Code2, User, Tag, Layers } from 'lucide-react';

const DETAILS = [
  { id: 'project', label: 'Project', value: 'GobiTestLab', icon: FlaskConical },
  { id: 'creator', label: 'Creator', value: 'Gobinath Palaniyandi', icon: User },
  { id: 'category', label: 'Category', value: 'QA Automation Portfolio', icon: Tag },
  {
    id: 'frameworks',
    label: 'Frameworks',
    value: 'Playwright, Cypress, Selenium',
    icon: Code2,
  },
];

const PURPOSE = [
  'Provide realistic, public practice targets for manual QA and automation engineers.',
  'Keep every module automation friendly: stable data-testid attributes, accessible labels and semantic HTML.',
  'Run entirely on local demo data with no sign-up, no backend and no paid services.',
  'Grow module by module, starting with the Authentication Lab and expanding in later phases.',
];

const STACK = ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Lucide React'];

export default function About() {
  return (
    <div data-testid="about-page">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 px-6 py-10 sm:px-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-500">
              <FlaskConical className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              About GobiTestLab
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            A QA Automation Playground built for engineers who want dependable, real-world practice
            scenarios without spinning up their own test environments.
          </p>
        </div>

        <div className="px-6 py-8 sm:px-10">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Project Details
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2" data-testid="about-details">
            {DETAILS.map(({ id, label, value, icon: Icon }) => (
              <div
                key={id}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4"
                data-testid={`about-${id}`}
              >
                <Icon className="mt-0.5 h-5 w-5 text-blue-600" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Purpose
          </h2>
          <ul className="mt-4 space-y-3" data-testid="about-purpose">
            {PURPOSE.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-blue-600 to-violet-500" />
                {item}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Built With
          </h2>
          <div className="mt-4 flex flex-wrap gap-2" data-testid="about-stack">
            {STACK.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700"
              >
                <Layers className="h-3.5 w-3.5 text-violet-500" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
