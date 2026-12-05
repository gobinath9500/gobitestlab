import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { FlaskConical, LayoutDashboard, Info, Menu, X, Github } from 'lucide-react';
import { LAB_MODULES } from '@/data/modules';

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    [
      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-blue-600 text-white shadow-sm'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white',
    ].join(' ');

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-slate-900 px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-blue-400" data-testid="mobile-logo" />
          <span className="text-sm font-bold text-white">GobiTestLab</span>
        </div>
        <button
          type="button"
          data-testid="sidebar-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {open && (
        <div
          className="fixed inset-0 top-[52px] z-20 bg-slate-900/50 lg:hidden"
          data-testid="sidebar-backdrop"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={[
            'fixed inset-y-0 left-0 z-40 w-72 transform bg-slate-900 transition-transform duration-200 lg:static lg:translate-x-0',
            open ? 'translate-x-0' : '-translate-x-full',
          ].join(' ')}
          data-testid="sidebar"
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-500">
                <FlaskConical className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-base font-bold text-white">GobiTestLab</p>
                <p className="text-xs text-slate-400">QA Automation Playground</p>
              </div>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" data-testid="sidebar-nav">
              <NavLink to="/" end className={navLinkClass} data-testid="nav-dashboard">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </NavLink>

              {LAB_MODULES.map((m) => (
                <NavLink
                  key={m.id}
                  to={m.path}
                  className={navLinkClass}
                  data-testid={`nav-${m.id}`}
                >
                  <m.icon className="h-4 w-4" />
                  {m.title.replace(' Lab', '')}
                </NavLink>
              ))}

              <NavLink to="/about" className={navLinkClass} data-testid="nav-about">
                <Info className="h-4 w-4" />
                About Project
              </NavLink>
            </nav>

            <div className="border-t border-slate-800 px-5 py-4">
              <p className="text-xs text-slate-400">
                Created by <span className="font-semibold text-slate-200">Gobinath Palaniyandi</span>
              </p>
              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <Github className="h-3.5 w-3.5" />
                <span>Local demo data only</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
