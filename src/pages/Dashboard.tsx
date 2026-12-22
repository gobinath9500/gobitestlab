import { ChangeEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, FlaskConical, Layers, ListChecks, Workflow } from 'lucide-react';
import { LAB_MODULES } from '@/data/modules';

const STATS = [
  { id: 'modules', label: 'Practice Modules', value: '10', icon: Layers },
  { id: 'scenarios', label: 'Practice Scenarios', value: '100+', icon: ListChecks },
  { id: 'frameworks', label: 'Automation Frameworks', value: '3', icon: Workflow },
];

const FRAMEWORKS = ['Playwright', 'Cypress', 'Selenium'];

export default function Dashboard() {
  const [profileImage, setProfileImage] = useState('/Gobi.jpg');

  useEffect(() => {
    const savedImage = window.localStorage.getItem('gobitestlab-profile-image');
    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  const handleProfileImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/') || file.size > 2 * 1024 * 1024) {
      event.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const imageData = String(reader.result);
      setProfileImage(imageData);
      window.localStorage.setItem('gobitestlab-profile-image', imageData);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div data-testid="dashboard-page">
      {/* Hero */}
      <section className="overflow-hidden rounded-2xl bg-slate-900 px-6 py-10 sm:px-10 sm:py-14">
        <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-blue-300">
              <FlaskConical className="h-4 w-4" />
              QA Automation Playground
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Welcome to GobiTestLab
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
              Explore, test and automate real-world web application scenarios using Playwright,
              Cypress and Selenium. Every module gives you stable selectors, predictable flows and
              realistic practice targets.
            </p>
            <div className="mt-6 flex flex-wrap gap-2" data-testid="framework-badges">
              {FRAMEWORKS.map((fw) => (
                <span
                  key={fw}
                  className="rounded-full border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-slate-200"
                >
                  {fw}
                </span>
              ))}
            </div>
          </div>

          <div
            className="flex flex-col items-center rounded-2xl border border-slate-700/80 bg-slate-800/70 px-5 py-6 text-center"
            data-testid="profile-card"
          >
            <div className="relative">
              <img
                src={profileImage}
                alt="Gobinath Palaniyandi"
                className="h-28 w-28 rounded-full object-cover object-top ring-4 ring-blue-500/30"
                data-testid="profile-image"
              />
              <label
                htmlFor="profile-photo"
                className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white shadow-lg ring-2 ring-slate-900 transition-colors hover:bg-blue-500"
                title="Add photo from desktop"
                data-testid="profile-photo-upload"
              >
                <Camera className="h-4 w-4" />
                <span className="sr-only">Add photo from desktop</span>
              </label>
              <input
                id="profile-photo"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleProfileImage}
              />
            </div>
            <p className="mt-4 text-lg font-bold text-white">Gobinath Palaniyandi</p>
            <p className="mt-1 text-sm font-medium text-blue-300">QA Engineer</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-8 grid gap-4 sm:grid-cols-3" data-testid="stats-cards">
        {STATS.map(({ id, label, value, icon: Icon }) => (
          <div
            key={id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            data-testid={`stat-${id}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">{label}</span>
              <Icon className="h-5 w-5 text-blue-600" />
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
          </div>
        ))}
      </section>

      {/* Modules */}
      <section className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Practice Modules</h2>
            <p className="mt-1 text-sm text-slate-500">
              Ten dedicated labs, each focused on one real-world automation challenge.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" data-testid="module-cards">
          {LAB_MODULES.map((m) => (
            <Link
              key={m.id}
              to={m.path}
              data-testid={`module-card-${m.id}`}
              className="group relative flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${m.accent}`}
                >
                  <m.icon className="h-5 w-5 text-white" />
                </div>
                {m.status === 'live' ? (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                    Live
                  </span>
                ) : (
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500 ring-1 ring-inset ring-slate-200">
                    Coming soon
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900">{m.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-500">{m.description}</p>

              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                Open module
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
