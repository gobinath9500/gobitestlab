import { useState, type FormEvent } from 'react';
import { Clock3, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'TRACE';

interface ApiUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface RequestHeader {
  id: number;
  name: string;
  value: string;
}

interface MockResponse {
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

interface RequestHistoryItem {
  id: string;
  method: HttpMethod;
  url: string;
  headers: RequestHeader[];
  body: string;
  status: number;
  responseTime: number;
}

const INITIAL_USERS: ApiUser[] = [
  { id: 1, name: 'Avery Johnson', email: 'avery@example.test', role: 'QA Engineer' },
  { id: 2, name: 'Rohan Mehta', email: 'rohan@example.test', role: 'Frontend Developer' },
  { id: 3, name: 'Nina Chen', email: 'nina@example.test', role: 'Product Designer' },
];

const METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'TRACE'];
const SUPPORTED_METHODS = new Set<HttpMethod>(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);
const DEFAULT_HEADERS: RequestHeader[] = [{ id: 1, name: 'Content-Type', value: 'application/json' }];
const DEMO_DELAY_MS = 240;

const SCENARIOS: Array<{ label: string; method: HttpMethod; url: string; body: string }> = [
  { label: 'Successful GET', method: 'GET', url: '/api/users', body: '' },
  { label: 'Successful POST', method: 'POST', url: '/api/users', body: '{\n  "name": "Jordan Lee",\n  "email": "jordan@example.test",\n  "role": "QA Analyst"\n}' },
  { label: 'Successful PUT', method: 'PUT', url: '/api/users/1', body: '{\n  "name": "Avery Johnson",\n  "email": "avery.updated@example.test",\n  "role": "Senior QA Engineer"\n}' },
  { label: 'Successful PATCH', method: 'PATCH', url: '/api/users/1', body: '{\n  "role": "Automation Engineer"\n}' },
  { label: 'Successful DELETE', method: 'DELETE', url: '/api/users/1', body: '' },
  { label: 'Invalid endpoint', method: 'GET', url: '/api/unknown', body: '' },
  { label: 'Invalid JSON', method: 'POST', url: '/api/users', body: '{\n  "name": "Broken JSON",\n' },
  { label: 'Missing request data', method: 'POST', url: '/api/users', body: '{\n  "name": "Missing Email"\n}' },
  { label: 'Unsupported method', method: 'TRACE', url: '/api/users', body: '' },
];

const REQUEST_EDITOR_CLASS =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';
const buttonClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300';
const outlineButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200';
const panelClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6';

function isJsonObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function makeErrorResponse(status: number, message: string): MockResponse {
  return {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'x-demo-api': 'local mock' },
    body: { error: message },
  };
}

function resolveLocalPath(value: string) {
  try {
    const parsed = new URL(value, 'http://localhost');
    const isLocalHost = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
    if (!isLocalHost || parsed.protocol !== 'http:') {
      return { path: '', error: 'Only local demo API URLs are supported. Use a /api/... path.' };
    }
    return { path: parsed.pathname.replace(/\/+$/, '') || '/', error: '' };
  } catch {
    return { path: '', error: 'Enter a valid local API URL.' };
  }
}

function getRequiredUserFields(body: Record<string, unknown>) {
  const missing: string[] = [];
  if (typeof body.name !== 'string' || !body.name.trim()) missing.push('name');
  if (typeof body.email !== 'string' || !body.email.trim()) missing.push('email');
  return missing;
}

function createMockResponse(
  method: HttpMethod,
  path: string,
  body: unknown,
  users: ApiUser[],
  updateUsers: (update: (current: ApiUser[]) => ApiUser[]) => void
): MockResponse {
  const responseHeaders = { 'content-type': 'application/json; charset=utf-8', 'x-demo-api': 'local mock' };
  const userIdMatch = path.match(/^\/api\/users\/(\d+)$/);
  const userId = userIdMatch ? Number(userIdMatch[1]) : null;

  if (method === 'GET' && path === '/api/users') {
    return { status: 200, headers: responseHeaders, body: { data: users, count: users.length } };
  }
  if (method === 'GET' && userId !== null) {
    const user = users.find((item) => item.id === userId);
    return user
      ? { status: 200, headers: responseHeaders, body: user }
      : makeErrorResponse(404, `User ${userId} was not found.`);
  }
  if (method === 'POST' && path === '/api/users') {
    if (!isJsonObject(body)) return makeErrorResponse(400, 'Request body is required and must be a JSON object.');
    const missing = getRequiredUserFields(body);
    if (missing.length) return makeErrorResponse(400, `Missing required fields: ${missing.join(', ')}.`);
    const nextId = users.reduce((maximum, item) => Math.max(maximum, item.id), 0) + 1;
    const user: ApiUser = {
      id: nextId,
      name: (body.name as string).trim(),
      email: (body.email as string).trim(),
      role: typeof body.role === 'string' && body.role.trim() ? body.role.trim() : 'QA Engineer',
    };
    updateUsers((current) => [...current, user]);
    return { status: 201, headers: { ...responseHeaders, location: `/api/users/${user.id}` }, body: user };
  }

  if (userId === 1 && (method === 'PUT' || method === 'PATCH')) {
    const existing = users.find((item) => item.id === 1);
    if (!existing) return makeErrorResponse(404, 'User 1 was not found.');
    if (!isJsonObject(body)) return makeErrorResponse(400, 'Request body is required and must be a JSON object.');
    if (method === 'PUT') {
      const missing = getRequiredUserFields(body);
      if (missing.length) return makeErrorResponse(400, `Missing required fields: ${missing.join(', ')}.`);
      const replacement: ApiUser = {
        id: existing.id,
        name: (body.name as string).trim(),
        email: (body.email as string).trim(),
        role: typeof body.role === 'string' && body.role.trim() ? body.role.trim() : 'QA Engineer',
      };
      updateUsers((current) => current.map((user) => user.id === 1 ? replacement : user));
      return { status: 200, headers: responseHeaders, body: replacement };
    }

    const fields = ['name', 'email', 'role'] as const;
    const updates: Partial<Pick<ApiUser, 'name' | 'email' | 'role'>> = {};
    for (const field of fields) {
      if (body[field] !== undefined) {
        if (typeof body[field] !== 'string' || !body[field].trim()) {
          return makeErrorResponse(400, `Field "${field}" must be a non-empty string.`);
        }
        updates[field] = body[field].trim();
      }
    }
    if (Object.keys(updates).length === 0) {
      return makeErrorResponse(400, 'Provide at least one field to update: name, email or role.');
    }
    const updated: ApiUser = { ...existing, ...updates };
    updateUsers((current) => current.map((user) => user.id === 1 ? updated : user));
    return { status: 200, headers: responseHeaders, body: updated };
  }

  if (method === 'DELETE' && userId === 1) {
    const existing = users.find((item) => item.id === 1);
    if (!existing) return makeErrorResponse(404, 'User 1 was not found.');
    updateUsers((current) => current.filter((user) => user.id !== 1));
    return { status: 200, headers: responseHeaders, body: { message: 'User 1 deleted.', id: 1 } };
  }

  return makeErrorResponse(404, `No demo endpoint matches ${method} ${path}.`);
}

function prettyJson(value: unknown) {
  return JSON.stringify(value, null, 2);
}

export default function ApiTestingLab() {
  const [method, setMethod] = useState<HttpMethod>('GET');
  const [url, setUrl] = useState('/api/users');
  const [headers, setHeaders] = useState<RequestHeader[]>(DEFAULT_HEADERS);
  const [nextHeaderId, setNextHeaderId] = useState(2);
  const [requestBody, setRequestBody] = useState('');
  const [users, setUsers] = useState<ApiUser[]>(INITIAL_USERS);
  const [response, setResponse] = useState<MockResponse | null>(null);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [apiError, setApiError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [history, setHistory] = useState<RequestHistoryItem[]>([]);

  const addHeader = () => {
    setHeaders((current) => [...current, { id: nextHeaderId, name: '', value: '' }]);
    setNextHeaderId((current) => current + 1);
  };

  const updateHeader = (id: number, field: 'name' | 'value', value: string) => {
    setHeaders((current) => current.map((header) => header.id === id ? { ...header, [field]: value } : header));
  };

  const removeHeader = (id: number) => {
    setHeaders((current) => current.filter((header) => header.id !== id));
  };

  const sendRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const request = {
      method,
      url: url.trim(),
      headers: headers.map((header) => ({ ...header })),
      body: requestBody,
    };
    setApiError('');
    setResponse(null);
    setResponseTime(null);
    setIsSending(true);

    const completeRequest = (result: MockResponse, simulatedMs: number) => {
      setResponse(result);
      setResponseTime(simulatedMs);
      const errorMessage = isJsonObject(result.body) && typeof result.body.error === 'string'
        ? result.body.error
        : '';
      setApiError(errorMessage);
      setHistory((current) => [
        {
          id: `${Date.now()}-${Math.floor(Math.random() * 100000)}`,
          ...request,
          status: result.status,
          responseTime: simulatedMs,
        },
        ...current,
      ].slice(0, 10));
    };

    try {
      if (!request.url) {
        completeRequest(makeErrorResponse(0, 'URL is required.'), 0);
        return;
      }
      if (!SUPPORTED_METHODS.has(request.method)) {
        completeRequest(makeErrorResponse(0, `Unsupported HTTP method: ${request.method}.`), 0);
        return;
      }

      const localPath = resolveLocalPath(request.url);
      if (localPath.error) {
        completeRequest(makeErrorResponse(0, localPath.error), 0);
        return;
      }

      const requestHeaderMap: Record<string, string> = {};
      const seenHeaderNames = new Set<string>();
      for (const header of request.headers) {
        const name = header.name.trim();
        const value = header.value.trim();
        if (!name && !value) continue;
        if (!name || !value) {
          completeRequest(makeErrorResponse(0, 'Each request header needs both a name and a value.'), 0);
          return;
        }
        if (!/^[A-Za-z0-9-]+$/.test(name)) {
          completeRequest(makeErrorResponse(0, `Invalid request header name: ${name}.`), 0);
          return;
        }
        if (seenHeaderNames.has(name.toLowerCase())) {
          completeRequest(makeErrorResponse(0, `Duplicate request header: ${name}.`), 0);
          return;
        }
        seenHeaderNames.add(name.toLowerCase());
        requestHeaderMap[name] = value;
      }

      let parsedBody: unknown;
      if (request.body.trim()) {
        try {
          parsedBody = JSON.parse(request.body) as unknown;
        } catch {
          completeRequest(makeErrorResponse(400, 'Request body must contain valid JSON.'), 0);
          return;
        }
      }

      await new Promise<void>((resolve) => window.setTimeout(resolve, DEMO_DELAY_MS));
      const result = createMockResponse(request.method, localPath.path, parsedBody, users, setUsers);
      completeRequest(result, DEMO_DELAY_MS);
    } finally {
      setIsSending(false);
    }
  };

  const selectScenario = (scenario: typeof SCENARIOS[number]) => {
    setMethod(scenario.method);
    setUrl(scenario.url);
    setRequestBody(scenario.body);
    setApiError('');
  };

  const loadHistoryItem = (item: RequestHistoryItem) => {
    setMethod(item.method);
    setUrl(item.url);
    setHeaders(item.headers.map((header) => ({ ...header })));
    setNextHeaderId(item.headers.reduce((maximum, header) => Math.max(maximum, header.id), 0) + 1);
    setRequestBody(item.body);
    setApiError('');
  };

  const clearResponse = () => {
    setResponse(null);
    setResponseTime(null);
    setApiError('');
  };

  const resetDemoApi = () => {
    setUsers(INITIAL_USERS);
    clearResponse();
  };

  const statusLabel = response
    ? response.status === 0 ? 'Not sent' : `${response.status}`
    : 'No response';
  const responseIsSuccess = Boolean(response && response.status >= 200 && response.status < 300);

  return (
    <div className="space-y-7" data-testid="api-testing-lab-page">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
            <span className="font-mono text-base">{'{ }'}</span>
            QA Automation Playground
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">API Testing Lab</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Build requests against reliable local mock endpoints. Requests never leave this page and no backend is required.
          </p>
        </div>
        <button type="button" onClick={resetDemoApi} className="self-start rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
          <RotateCcw className="mr-2 inline h-4 w-4" /> Reset demo data
        </button>
      </header>

      <section className={panelClass} aria-labelledby="request-builder-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="request-builder-heading" className="text-lg font-bold text-slate-900">Request builder</h2>
            <p className="mt-1 text-sm text-slate-500">Choose a method, enter a local endpoint and send a demo request.</p>
          </div>
          <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Local mock API · no network requests</span>
        </div>

        <form onSubmit={sendRequest} className="mt-5 space-y-5">
          <div className="grid gap-3 sm:grid-cols-[150px_minmax(0,1fr)_auto]">
            <div>
              <label htmlFor="http-method-select" className="mb-1.5 block text-xs font-semibold text-slate-600">Method</label>
              <select
                id="http-method-select"
                data-testid="http-method-select"
                value={method}
                onChange={(event) => setMethod(event.target.value as HttpMethod)}
                className={REQUEST_EDITOR_CLASS}
              >
                {METHODS.map((option) => <option key={option} value={option}>{option === 'TRACE' ? 'TRACE (unsupported)' : option}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="api-url-input" className="mb-1.5 block text-xs font-semibold text-slate-600">Local API URL</label>
              <input
                id="api-url-input"
                data-testid="api-url-input"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="/api/users"
                autoComplete="off"
                className={`${REQUEST_EDITOR_CLASS} font-mono`}
              />
            </div>
            <div className="sm:self-end">
              <button type="submit" data-testid="send-request-button" disabled={isSending} className={`${buttonClass} w-full sm:w-auto`}>
                {isSending
                  ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> Sending…</>
                  : <><Play className="h-4 w-4" /> Send Request</>}
              </button>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-slate-800">Request headers</h3>
              <button type="button" data-testid="add-header-button" onClick={addHeader} className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50">
                <Plus className="h-3.5 w-3.5" /> Add header
              </button>
            </div>
            <div data-testid="request-headers" className="space-y-2">
              {headers.map((header, index) => (
                <div key={header.id} className="grid gap-2 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto]">
                  <label className="sr-only" htmlFor={`request-header-name-${header.id}`}>Header {index + 1} name</label>
                  <input
                    id={`request-header-name-${header.id}`}
                    value={header.name}
                    onChange={(event) => updateHeader(header.id, 'name', event.target.value)}
                    placeholder="Header name"
                    className={REQUEST_EDITOR_CLASS}
                  />
                  <label className="sr-only" htmlFor={`request-header-value-${header.id}`}>Header {index + 1} value</label>
                  <input
                    id={`request-header-value-${header.id}`}
                    value={header.value}
                    onChange={(event) => updateHeader(header.id, 'value', event.target.value)}
                    placeholder="Header value"
                    className={REQUEST_EDITOR_CLASS}
                  />
                  <button type="button" onClick={() => removeHeader(header.id)} aria-label={`Remove header ${index + 1}`} className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-3 text-slate-500 hover:bg-red-50 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {headers.length === 0 && <p className="rounded-lg bg-slate-50 px-3 py-3 text-sm text-slate-500">No request headers added.</p>}
            </div>
          </div>

          <div>
            <label htmlFor="request-body-editor" className="mb-1.5 block text-sm font-bold text-slate-800">JSON request body</label>
            <textarea
              id="request-body-editor"
              data-testid="request-body-editor"
              value={requestBody}
              onChange={(event) => setRequestBody(event.target.value)}
              spellCheck={false}
              rows={7}
              placeholder={'{\n  "name": "Taylor Morgan",\n  "email": "taylor@example.test"\n}'}
              className={`${REQUEST_EDITOR_CLASS} min-h-36 resize-y font-mono text-xs leading-5`}
            />
            <p className="mt-1.5 text-xs text-slate-500">The request body is parsed as JSON locally. GET requests can leave it empty.</p>
          </div>

          <p
            data-testid="api-error-message"
            role={apiError ? 'alert' : undefined}
            aria-live="polite"
            className={`min-h-5 rounded-lg text-sm ${apiError ? 'border border-red-200 bg-red-50 px-3 py-2 text-red-700' : 'text-slate-500'}`}
          >
            {apiError}
          </p>
        </form>
      </section>

      <section className={panelClass} aria-labelledby="scenarios-heading">
        <div>
          <h2 id="scenarios-heading" className="text-lg font-bold text-slate-900">Test scenarios</h2>
          <p className="mt-1 text-sm text-slate-500">Load a scenario into the request builder, then send it when ready.</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {SCENARIOS.map((scenario) => (
            <button key={scenario.label} type="button" onClick={() => selectScenario(scenario)} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800">
              {scenario.label}
            </button>
          ))}
        </div>
      </section>

      <section className={panelClass} aria-labelledby="response-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="response-heading" className="text-lg font-bold text-slate-900">Response</h2>
            <p className="mt-1 text-sm text-slate-500">Mock response status, simulated duration, headers and JSON body.</p>
          </div>
          <button type="button" data-testid="clear-response-button" onClick={clearResponse} className={outlineButtonClass}>
            <XIcon /> Clear response
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">HTTP status</p>
            <p data-testid="response-status" className="mt-1 flex items-center gap-2 text-lg font-bold text-slate-900">
              {statusLabel}
              {response && <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${responseIsSuccess ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>{responseIsSuccess ? 'Success' : response.status === 0 ? 'Request error' : 'Error'}</span>}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Response time</p>
            <p data-testid="response-time" className="mt-1 flex items-center gap-2 text-lg font-bold text-slate-900">
              <Clock3 className="h-4 w-4 text-slate-400" />
              {responseTime === null ? '—' : `${responseTime} ms (simulated)`}
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <h3 className="mb-2 text-sm font-bold text-slate-800">Response headers</h3>
            <div data-testid="response-headers" className="min-h-28 rounded-xl border border-slate-200 bg-slate-50 p-3">
              {response ? (
                <dl className="space-y-2">
                  {Object.entries(response.headers).map(([name, value]) => (
                    <div key={name} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-2 text-xs">
                      <dt className="break-all font-semibold text-slate-600">{name}</dt>
                      <dd className="break-all font-mono text-slate-800">{value}</dd>
                    </div>
                  ))}
                </dl>
              ) : <p className="text-sm text-slate-400">Response headers will appear here.</p>}
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-sm font-bold text-slate-800">Response body</h3>
            <pre data-testid="response-body" className="min-h-28 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs leading-5 text-emerald-100">
              {response ? prettyJson(response.body) : 'Send a request to view the JSON response.'}
            </pre>
          </div>
        </div>
      </section>

      <section className={panelClass} aria-labelledby="request-history-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="request-history-heading" className="text-lg font-bold text-slate-900">Request history</h2>
            <p className="mt-1 text-sm text-slate-500">Recent requests are kept in this page session. Select one to restore its editor values.</p>
          </div>
          <button type="button" data-testid="clear-history-button" onClick={() => setHistory([])} disabled={history.length === 0} className={`${outlineButtonClass} disabled:cursor-not-allowed disabled:opacity-50`}>
            <Trash2 className="h-4 w-4" /> Clear history
          </button>
        </div>
        <div data-testid="request-history" className="mt-4">
          {history.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">No requests yet. Sent requests will be listed here.</p>
          ) : (
            <ul className="space-y-2">
              {history.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => loadHistoryItem(item)}
                    className="flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-3 text-left transition hover:border-blue-300 hover:bg-blue-50/50"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-bold ${item.method === 'GET' ? 'bg-emerald-50 text-emerald-700' : item.method === 'DELETE' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>{item.method}</span>
                      <span className="truncate font-mono text-xs text-slate-700">{item.url || '(empty URL)'}</span>
                    </span>
                    <span className="text-xs text-slate-500">
                      {item.status === 0 ? 'Not sent' : item.status} · {item.responseTime} ms simulated
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}

function XIcon() {
  return <span aria-hidden="true" className="text-base leading-none">×</span>;
}
