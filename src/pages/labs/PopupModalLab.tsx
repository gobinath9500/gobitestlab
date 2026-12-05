import { useState, type FormEvent } from 'react';
import Modal from '@/components/Modal';
import { useToasts, ToastContainer, type ToastKind } from '@/components/Toast';
import { emailIsValid } from '@/pages/auth/validation';
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Layers,
  Lock,
  Mail,
  MessageSquareWarning,
  MousePointerClick,
  Trash2,
  XCircle,
} from 'lucide-react';

const DEMO_LOGIN = { email: 'demo@test.com', password: 'Test@123' };

interface LoginModalErrors {
  email?: string;
  password?: string;
}

function SectionCard({
  id,
  icon: Icon,
  title,
  description,
  children,
}: {
  id: string;
  icon: typeof Bell;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-500">
          <Icon className="h-4.5 w-4.5 text-white" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">{description}</p>
        </div>
      </div>
      <div className="mt-5" data-testid={`${id}-section`}>
        {children}
      </div>
    </section>
  );
}

export default function PopupModalLab() {
  const { toasts, show, dismiss } = useToasts();

  const [confirmResult, setConfirmResult] = useState<string | null>(null);
  const [promptResult, setPromptResult] = useState<string | null>(null);

  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteCount, setDeleteCount] = useState(0);
  const [items, setItems] = useState(['Design review notes', 'Sprint backlog export']);

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginErrors, setLoginErrors] = useState<LoginModalErrors>({});
  const [loginError, setLoginError] = useState('');
  const [loginSuccess, setLoginSuccess] = useState('');

  const fireToast = (kind: ToastKind) => {
    const messages: Record<ToastKind, string> = {
      success: 'Success: the operation completed as expected.',
      error: 'Error: something went wrong while processing the request.',
      warning: 'Warning: please review the highlighted field before continuing.',
      info: 'Info: a background sync finished a few seconds ago.',
    };
    show(kind, messages[kind]);
  };

  const openLoginModal = () => {
    setLoginEmail('');
    setLoginPassword('');
    setLoginErrors({});
    setLoginError('');
    setLoginSuccess('');
    setLoginModalOpen(true);
  };

  const handleLoginModalSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoginSuccess('');
    const nextErrors: LoginModalErrors = {};
    const trimmedEmail = loginEmail.trim();
    if (!trimmedEmail) nextErrors.email = 'Email is required.';
    else if (!emailIsValid(trimmedEmail)) nextErrors.email = 'Please enter a valid email address.';
    if (!loginPassword) nextErrors.password = 'Password is required.';

    setLoginErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (trimmedEmail === DEMO_LOGIN.email && loginPassword === DEMO_LOGIN.password) {
      setLoginError('');
      setLoginSuccess('Login successful. Welcome back, demo user!');
      show('success', 'Login modal signed in with demo credentials.');
      window.setTimeout(() => setLoginModalOpen(false), 1200);
    } else {
      setLoginError('Invalid credentials. Use demo@test.com / Test@123.');
    }
  };

  const confirmDelete = () => {
    setItems((prev) => prev.slice(0, -1));
    setDeleteModalOpen(false);
    setDeleteCount((c) => c + 1);
    show('success', 'Item deleted successfully.');
  };

  const inputClass = (hasError: boolean) =>
    [
      'block w-full rounded-lg border py-2.5 pl-10 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2',
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100',
    ].join(' ');

  const triggerClass =
    'inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90';

  const secondaryClass =
    'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50';

  return (
    <div data-testid="popup-modal-lab-page">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <MousePointerClick className="h-4 w-4" />
          Popup &amp; Modal Lab
        </span>
      </nav>

      <div className="space-y-6">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 via-violet-50 to-white px-6 py-8 sm:px-10">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Popup &amp; Modal Lab
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Practise automating browser dialogs, custom modals and toast notifications. Each
              interaction reports its outcome on the page so scripts can assert real results.
            </p>
          </div>
        </div>

        <SectionCard
          id="alert"
          icon={Bell}
          title="Alert Popup"
          description="Opens a native JavaScript alert. Accept the dialog to continue – the page confirms it was handled."
        >
          <button
            type="button"
            data-testid="alert-button"
            onClick={() => window.alert('This is a demo alert dialog from GobiTestLab.')}
            className={triggerClass}
          >
            <Bell className="h-4 w-4" />
            Show Alert
          </button>
        </SectionCard>

        <SectionCard
          id="confirm"
          icon={MessageSquareWarning}
          title="Confirmation Popup"
          description="Opens a native confirm dialog. Your choice (OK or Cancel) is displayed below the button."
        >
          <button
            type="button"
            data-testid="confirm-button"
            onClick={() => {
              const accepted = window.confirm('Do you approve this demo action?');
              setConfirmResult(accepted ? 'OK' : 'Cancel');
            }}
            className={triggerClass}
          >
            <MessageSquareWarning className="h-4 w-4" />
            Show Confirm
          </button>
          {confirmResult && (
            <p
              className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
              data-testid="confirm-result"
              role="status"
            >
              You selected: <span className="font-bold">{confirmResult}</span>
            </p>
          )}
        </SectionCard>

        <SectionCard
          id="prompt"
          icon={MessageSquareWarning}
          title="Prompt Popup"
          description="Opens a native prompt dialog. The text you enter appears below; cancelling or leaving it empty is handled gracefully."
        >
          <button
            type="button"
            data-testid="prompt-button"
            onClick={() => {
              const entered = window.prompt('What is your favourite testing framework?');
              if (entered === null) setPromptResult('cancelled');
              else if (entered.trim() === '') setPromptResult('empty');
              else setPromptResult(entered.trim());
            }}
            className={triggerClass}
          >
            <MessageSquareWarning className="h-4 w-4" />
            Show Prompt
          </button>
          {promptResult && (
            <p
              className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700"
              data-testid="prompt-result"
              role="status"
            >
              {promptResult === 'cancelled' && 'You cancelled the prompt.'}
              {promptResult === 'empty' && 'You submitted an empty response.'}
              {!['cancelled', 'empty'].includes(promptResult) && (
                <>
                  You entered: <span className="font-bold">{promptResult}</span>
                </>
              )}
            </p>
          )}
        </SectionCard>

        <SectionCard
          id="modal"
          icon={Layers}
          title="Custom Modal"
          description="A professional in-app modal. Close it with the X icon, the Escape key, or by clicking the dark backdrop."
        >
          <button
            type="button"
            data-testid="modal-open-button"
            onClick={() => setInfoModalOpen(true)}
            className={triggerClass}
          >
            <Layers className="h-4 w-4" />
            Open Modal
          </button>
        </SectionCard>

        <SectionCard
          id="delete"
          icon={Trash2}
          title="Confirmation Modal – Delete Item"
          description="Deleting requires explicit confirmation. Cancel keeps the item; Confirm Delete removes it and reports success."
        >
          <ul className="mb-4 space-y-2" data-testid="delete-item-list">
            {items.map((item, index) => (
              <li
                key={item}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700"
              >
                <span>{item}</span>
                <span className="text-xs font-medium text-slate-400">item {index + 1}</span>
              </li>
            ))}
            {items.length === 0 && (
              <li className="rounded-lg border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-400">
                All demo items deleted. Use Reset items to restore them.
              </li>
            )}
          </ul>
          {deleteCount > 0 && (
            <p
              className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
              data-testid="delete-success"
              role="status"
            >
              Item deleted successfully ({deleteCount}
              {deleteCount === 1 ? ' deletion' : ' deletions'} so far).
            </p>
          )}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              data-testid="delete-button"
              onClick={() => setDeleteModalOpen(true)}
              disabled={items.length === 0}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" />
              Delete Item
            </button>
            <button
              type="button"
              data-testid="delete-reset-button"
              onClick={() => {
                setItems(['Design review notes', 'Sprint backlog export']);
                setDeleteCount(0);
              }}
              className={secondaryClass}
            >
              Reset items
            </button>
          </div>
        </SectionCard>

        <SectionCard
          id="login-modal"
          icon={Lock}
          title="Login Modal"
          description="A sign-in form inside a modal with validation, show/hide password and demo credentials. Success and error messages appear inside the modal."
        >
          <button
            type="button"
            data-testid="login-modal-button"
            onClick={openLoginModal}
            className={triggerClass}
          >
            <Lock className="h-4 w-4" />
            Open Login Modal
          </button>
        </SectionCard>

        <SectionCard
          id="toasts"
          icon={CheckCircle2}
          title="Toast Notifications"
          description="Each button raises a different toast. They disappear automatically after a few seconds and can be dismissed manually."
        >
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              data-testid="toast-success-button"
              onClick={() => fireToast('success')}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <CheckCircle2 className="h-4 w-4" />
              Success Toast
            </button>
            <button
              type="button"
              data-testid="toast-error-button"
              onClick={() => fireToast('error')}
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <XCircle className="h-4 w-4" />
              Error Toast
            </button>
            <button
              type="button"
              data-testid="toast-warning-button"
              onClick={() => fireToast('warning')}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <AlertTriangle className="h-4 w-4" />
              Warning Toast
            </button>
            <button
              type="button"
              data-testid="toast-info-button"
              onClick={() => fireToast('info')}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Info className="h-4 w-4" />
              Info Toast
            </button>
          </div>
        </SectionCard>
      </div>

      {/* Custom info modal */}
      <Modal
        open={infoModalOpen}
        onClose={() => setInfoModalOpen(false)}
        testId="modal-container"
        title="Example modal"
        description="A reusable modal component for automation practice."
      >
        <p>
          This modal supports three closing strategies: the X button in the header, the Escape key,
          and clicking the dark backdrop outside the panel. Background scrolling is locked while
          the modal is open.
        </p>
        <div className="mt-5 flex justify-end">
          <button
            type="button"
            data-testid="modal-container-close-footer"
            onClick={() => setInfoModalOpen(false)}
            className={triggerClass}
          >
            Close Modal
          </button>
        </div>
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        testId="delete-modal"
        title="Delete this item?"
        description="This action cannot be undone in a real application."
        footer={
          <>
            <button
              type="button"
              data-testid="delete-cancel-button"
              onClick={() => setDeleteModalOpen(false)}
              className={`w-full sm:w-auto ${secondaryClass}`}
            >
              Cancel
            </button>
            <button
              type="button"
              data-testid="delete-confirm-button"
              onClick={confirmDelete}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 sm:w-auto"
            >
              <Trash2 className="h-4 w-4" />
              Confirm Delete
            </button>
          </>
        }
      >
        <p>The selected demo item will be removed from the list on this page.</p>
      </Modal>

      {/* Login modal */}
      <Modal
        open={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        testId="login-modal"
        title="Sign in"
        description="Demo credentials: demo@test.com / Test@123"
      >
        <form onSubmit={handleLoginModalSubmit} noValidate className="space-y-4">
          {loginSuccess && (
            <div
              className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
              data-testid="login-modal-success"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              {loginSuccess}
            </div>
          )}

          {loginError && (
            <div
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              data-testid="login-modal-error"
              role="alert"
            >
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {loginError}
            </div>
          )}

          <div>
            <label
              htmlFor="login-modal-email"
              className="block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-modal-email"
                data-testid="login-modal-email"
                type="email"
                autoComplete="email"
                placeholder="demo@test.com"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  if (loginErrors.email) setLoginErrors((p) => ({ ...p, email: undefined }));
                }}
                aria-invalid={Boolean(loginErrors.email)}
                aria-describedby={loginErrors.email ? 'login-modal-email-error' : undefined}
                className={inputClass(Boolean(loginErrors.email))}
              />
            </div>
            {loginErrors.email && (
              <p
                id="login-modal-email-error"
                data-testid="login-modal-email-error"
                className="mt-1.5 text-xs font-medium text-red-600"
                role="alert"
              >
                {loginErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-modal-password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-modal-password"
                data-testid="login-modal-password"
                type={showLoginPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={loginPassword}
                onChange={(e) => {
                  setLoginPassword(e.target.value);
                  if (loginErrors.password)
                    setLoginErrors((p) => ({ ...p, password: undefined }));
                }}
                aria-invalid={Boolean(loginErrors.password)}
                aria-describedby={loginErrors.password ? 'login-modal-password-error' : undefined}
                className={[inputClass(Boolean(loginErrors.password)), 'pr-11'].join(' ')}
              />
              <button
                type="button"
                data-testid="login-modal-toggle-password"
                aria-label={showLoginPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowLoginPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {loginErrors.password && (
              <p
                id="login-modal-password-error"
                data-testid="login-modal-password-error"
                className="mt-1.5 text-xs font-medium text-red-600"
                role="alert"
              >
                {loginErrors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            data-testid="login-modal-submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Sign In
          </button>
        </form>
      </Modal>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
