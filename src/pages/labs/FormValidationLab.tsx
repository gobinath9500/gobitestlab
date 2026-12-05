import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  Eye,
  EyeOff,
  FileText,
  RotateCcw,
  Send,
} from 'lucide-react';

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  gender: string;
  skills: string[];
  country: string;
  department: string[];
  dob: string;
  appointmentDate: string;
  address: string;
  terms: boolean;
  numericInput: string;
  alphaInput: string;
  specialInput: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  gender: '',
  skills: [],
  country: '',
  department: [],
  dob: '',
  appointmentDate: '',
  address: '',
  terms: false,
  numericInput: '',
  alphaInput: '',
  specialInput: '',
};

const NAME_MIN = 3;
const NAME_MAX = 50;
const ADDRESS_MIN = 10;
const ADDRESS_MAX = 200;
const PHONE_MIN = 10;
const PHONE_MAX = 15;

const GENDERS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

const SKILLS = [
  'Manual Testing',
  'Playwright',
  'Cypress',
  'Selenium',
  'API Testing',
  'Performance Testing',
];

const COUNTRIES = [
  'India',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Singapore',
  'United Arab Emirates',
  'Netherlands',
];

const DEPARTMENTS = [
  'Quality Assurance',
  'Development',
  'Product',
  'Design',
  'DevOps',
  'Security',
  'Support',
];

const SCENARIOS: { kind: string; tone: string; items: string[] }[] = [
  {
    kind: 'Positive scenarios',
    tone: 'text-emerald-700 border-emerald-200 bg-emerald-50',
    items: [
      'Submit the form with every field filled with valid data.',
      'Use a name of exactly 3 and exactly 50 characters.',
      'Enter a phone number with 10 to 15 digits.',
      'Submit with all four password rules satisfied and matching confirmation.',
      'Select multiple skills and departments and verify all are submitted.',
      'Pick a past date of birth and a future appointment date.',
    ],
  },
  {
    kind: 'Negative scenarios',
    tone: 'text-red-700 border-red-200 bg-red-50',
    items: [
      'Submit the empty form and verify all required errors appear.',
      'Enter an email without "@" or without a domain.',
      'Enter 9 digits or 16 digits in the phone field.',
      'Type letters in the numbers-only field or digits in the letters-only field.',
      'Use a password missing one of the four required rules.',
      'Make confirm password differ from password.',
      'Pick a future date of birth or a past appointment date.',
      'Submit without accepting the terms and conditions.',
    ],
  },
  {
    kind: 'Boundary scenarios',
    tone: 'text-amber-700 border-amber-200 bg-amber-50',
    items: [
      'Full name with 2 characters (invalid) and 3 characters (valid).',
      'Full name with 50 characters (valid) and 51 characters (invalid).',
      'Phone with 9 digits (invalid), 10 digits (valid) and 15 digits (valid).',
      'Password with exactly 8 characters including all rules.',
      'Date of birth set to today (invalid) and yesterday (valid).',
      'Appointment date set to today (invalid) and tomorrow (valid).',
    ],
  },
];

function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

function validateField(field: keyof FormValues, values: FormValues): string | undefined {
  switch (field) {
    case 'fullName': {
      const value = values.fullName.trim();
      if (!value) return 'Full name is required.';
      if (value.length < NAME_MIN) return `Full name must be at least ${NAME_MIN} characters.`;
      if (value.length > NAME_MAX) return `Full name must be at most ${NAME_MAX} characters.`;
      return undefined;
    }
    case 'email': {
      const value = values.email.trim();
      if (!value) return 'Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
      return undefined;
    }
    case 'phone': {
      const value = values.phone.trim();
      if (!value) return 'Phone number is required.';
      if (/[A-Za-z]/.test(value)) return 'Phone number must not contain alphabetic characters.';
      const digits = digitsOnly(value);
      if (digits.length < PHONE_MIN) return `Phone number must be at least ${PHONE_MIN} digits.`;
      if (digits.length > PHONE_MAX) return `Phone number must be at most ${PHONE_MAX} digits.`;
      return undefined;
    }
    case 'password': {
      const value = values.password;
      if (!value) return 'Password is required.';
      if (value.length < 8) return 'Password must be at least 8 characters.';
      if (!/[A-Z]/.test(value)) return 'Password must contain an uppercase letter.';
      if (!/[a-z]/.test(value)) return 'Password must contain a lowercase letter.';
      if (!/\d/.test(value)) return 'Password must contain a number.';
      if (!/[^A-Za-z0-9]/.test(value)) return 'Password must contain a special character.';
      return undefined;
    }
    case 'confirmPassword': {
      if (!values.confirmPassword) return 'Please confirm your password.';
      if (values.confirmPassword !== values.password) return 'Passwords do not match.';
      return undefined;
    }
    case 'gender': {
      if (!values.gender) return 'Please select a gender.';
      return undefined;
    }
    case 'skills': {
      if (values.skills.length === 0) return 'Please select at least one skill.';
      return undefined;
    }
    case 'department': {
      if (values.department.length === 0) return 'Please select at least one department.';
      return undefined;
    }
    case 'country': {
      if (!values.country) return 'Please select a country.';
      return undefined;
    }
    case 'dob': {
      if (!values.dob) return 'Date of birth is required.';
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const dob = new Date(`${values.dob}T00:00:00`);
      if (Number.isNaN(dob.getTime())) return 'Please enter a valid date.';
      if (dob >= today) return 'Date of birth must be in the past.';
      return undefined;
    }
    case 'appointmentDate': {
      if (!values.appointmentDate) return 'Appointment date is required.';
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const appointment = new Date(`${values.appointmentDate}T00:00:00`);
      if (Number.isNaN(appointment.getTime())) return 'Please enter a valid date.';
      if (appointment <= today) return 'Appointment date must be in the future.';
      return undefined;
    }
    case 'address': {
      const value = values.address.trim();
      if (!value) return 'Address is required.';
      if (value.length < ADDRESS_MIN)
        return `Address must be at least ${ADDRESS_MIN} characters.`;
      if (value.length > ADDRESS_MAX)
        return `Address must be at most ${ADDRESS_MAX} characters.`;
      return undefined;
    }
    case 'terms': {
      if (!values.terms) return 'You must accept the terms and conditions.';
      return undefined;
    }
    case 'numericInput': {
      const value = values.numericInput.trim();
      if (!value) return 'Numeric input is required.';
      if (!/^\d+$/.test(value)) return 'Numbers only are allowed.';
      return undefined;
    }
    case 'alphaInput': {
      const value = values.alphaInput.trim();
      if (!value) return 'Letters only input is required.';
      if (!/^[A-Za-z]+$/.test(value)) return 'Letters only are allowed.';
      return undefined;
    }
    case 'specialInput': {
      const value = values.specialInput.trim();
      if (!value) return 'Special character input is required.';
      if (!/[^A-Za-z0-9]/.test(value)) return 'Input must contain at least one special character.';
      return undefined;
    }
    default:
      return undefined;
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as (keyof FormValues)[]).forEach((field) => {
    const error = validateField(field, values);
    if (error) errors[field] = error;
  });
  return errors;
}

const PASSWORD_RULES = [
  { id: 'length', label: 'At least 8 characters', test: (v: string) => v.length >= 8 },
  { id: 'uppercase', label: 'One uppercase letter', test: (v: string) => /[A-Z]/.test(v) },
  { id: 'lowercase', label: 'One lowercase letter', test: (v: string) => /[a-z]/.test(v) },
  { id: 'number', label: 'One number', test: (v: string) => /\d/.test(v) },
  {
    id: 'special',
    label: 'One special character',
    test: (v: string) => /[^A-Za-z0-9]/.test(v),
  },
];

const inputClass = (hasError: boolean) =>
  [
    'block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors',
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
      : 'border-slate-300 focus:border-blue-500 focus:ring-blue-100',
  ].join(' ');

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-red-600" data-testid={id} role="alert">
      {message}
    </p>
  );
}

function SectionTitle({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id} className="text-sm font-semibold uppercase tracking-wide text-slate-500">
      {children}
    </h2>
  );
}

function SectionDescription({ children }: { children: ReactNode }) {
  return <p className="mt-1 text-sm text-slate-500">{children}</p>;
}

type TextField =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'password'
  | 'confirmPassword'
  | 'address'
  | 'numericInput'
  | 'alphaInput'
  | 'specialInput';

export default function FormValidationLab() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const errors = validateAll(values);
  const showError = (field: keyof FormValues): string | undefined =>
    submitted || touched[field] ? errors[field] : undefined;

  const setValue = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setSuccess(null);
  };

  const handleTextChange =
    (field: TextField) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValue(field, e.target.value);

  const handleBlur = (field: keyof FormValues) => () =>
    setTouched((prev) => ({ ...prev, [field]: true }));

  const handleGender = (e: ChangeEvent<HTMLInputElement>) => {
    setValue('gender', e.target.value);
    setTouched((prev) => ({ ...prev, gender: true }));
  };

  const handleSkill = (e: ChangeEvent<HTMLInputElement>) => {
    const skill = e.target.value;
    const next = e.target.checked
      ? [...values.skills, skill]
      : values.skills.filter((s) => s !== skill);
    setValue('skills', next);
    setTouched((prev) => ({ ...prev, skills: true }));
  };

  const handleDepartment = (e: ChangeEvent<HTMLSelectElement>) => {
    setValue(
      'department',
      Array.from(e.target.selectedOptions, (option) => option.value),
    );
    setTouched((prev) => ({ ...prev, department: true }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const allErrors = validateAll(values);
    if (Object.keys(allErrors).length > 0) {
      setSubmitted(true);
      setSuccess(null);
      const firstField = (Object.keys(allErrors) as (keyof FormValues)[])[0];
      document.getElementById(firstField)?.focus();
      return;
    }
    setSubmitted(true);
    setSuccess(`Form submitted successfully. Welcome aboard, ${values.fullName.trim()}!`);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setSubmitted(false);
    setSubmitAttempted(false);
    setSuccess(null);
    setShowPassword(false);
  };

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const fieldCount = Object.keys(errors).length;
  const todayISO = new Date().toISOString().slice(0, 10);
  const tomorrowISO = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  return (
    <div data-testid="form-validation-lab-page">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-blue-600">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 via-violet-50 to-white px-6 py-8 sm:px-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-500 shadow-sm">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Form Validation Lab
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Practice required fields, length limits, format rules, character-type restrictions,
                matching passwords, radio groups, checkbox groups, single and multi-select
                dropdowns, past/future date rules and form submission handling.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-6 py-8 sm:px-10">
          {success && (
            <div
              className="mb-8 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-sm text-emerald-800"
              data-testid="form-success"
              role="status"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
              <div>
                <p className="font-semibold">{success}</p>
                <p className="mt-0.5 text-emerald-700">
                  Use the Reset button to clear the form and run another scenario.
                </p>
              </div>
            </div>
          )}

          {submitAttempted && !success && fieldCount > 0 && (
            <div
              className="mb-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-700"
              data-testid="form-error-summary"
              role="alert"
            >
              <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                The form has <span className="font-semibold">{fieldCount}</span> validation{' '}
                {fieldCount === 1 ? 'error' : 'errors'}. Fix the highlighted fields and submit
                again.
              </p>
            </div>
          )}

          {/* Text inputs */}
          <section data-testid="section-text-inputs" aria-labelledby="heading-text-inputs">
            <div className="mb-4">
              <SectionTitle id="heading-text-inputs">Text inputs</SectionTitle>
              <SectionDescription>
                Required entry, minimum and maximum length, and character-type rules: numbers only,
                letters only and special characters.
              </SectionDescription>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2 lg:col-span-3">
                <label htmlFor="fullName" className="block text-sm font-medium text-slate-700">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Gobinath Palaniyandi"
                  value={values.fullName}
                  onChange={handleTextChange('fullName')}
                  onBlur={handleBlur('fullName')}
                  data-testid="field-fullName"
                  aria-invalid={Boolean(showError('fullName'))}
                  aria-describedby={showError('fullName') ? 'error-fullName' : 'hint-fullName'}
                  className={`mt-1.5 ${inputClass(Boolean(showError('fullName')))}`}
                />
                <p id="hint-fullName" className="mt-1.5 text-xs text-slate-400">
                  Between {NAME_MIN} and {NAME_MAX} characters.
                </p>
                <FieldError id="error-fullName" message={showError('fullName')} />
              </div>

              <div>
                <label htmlFor="numericInput" className="block text-sm font-medium text-slate-700">
                  Numbers Only <span className="text-red-500">*</span>
                </label>
                <input
                  id="numericInput"
                  name="numericInput"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="e.g. 12345"
                  value={values.numericInput}
                  onChange={handleTextChange('numericInput')}
                  onBlur={handleBlur('numericInput')}
                  data-testid="field-numericInput"
                  aria-invalid={Boolean(showError('numericInput'))}
                  aria-describedby={showError('numericInput') ? 'error-numericInput' : 'hint-numericInput'}
                  className={`mt-1.5 ${inputClass(Boolean(showError('numericInput')))}`}
                />
                <p id="hint-numericInput" className="mt-1.5 text-xs text-slate-400">
                  Digits 0-9 only.
                </p>
                <FieldError id="error-numericInput" message={showError('numericInput')} />
              </div>

              <div>
                <label htmlFor="alphaInput" className="block text-sm font-medium text-slate-700">
                  Letters Only <span className="text-red-500">*</span>
                </label>
                <input
                  id="alphaInput"
                  name="alphaInput"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. QAEngineer"
                  value={values.alphaInput}
                  onChange={handleTextChange('alphaInput')}
                  onBlur={handleBlur('alphaInput')}
                  data-testid="field-alphaInput"
                  aria-invalid={Boolean(showError('alphaInput'))}
                  aria-describedby={showError('alphaInput') ? 'error-alphaInput' : 'hint-alphaInput'}
                  className={`mt-1.5 ${inputClass(Boolean(showError('alphaInput')))}`}
                />
                <p id="hint-alphaInput" className="mt-1.5 text-xs text-slate-400">
                  Letters A-Z only.
                </p>
                <FieldError id="error-alphaInput" message={showError('alphaInput')} />
              </div>

              <div>
                <label htmlFor="specialInput" className="block text-sm font-medium text-slate-700">
                  Special Characters <span className="text-red-500">*</span>
                </label>
                <input
                  id="specialInput"
                  name="specialInput"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. Code#2026"
                  value={values.specialInput}
                  onChange={handleTextChange('specialInput')}
                  onBlur={handleBlur('specialInput')}
                  data-testid="field-specialInput"
                  aria-invalid={Boolean(showError('specialInput'))}
                  aria-describedby={showError('specialInput') ? 'error-specialInput' : 'hint-specialInput'}
                  className={`mt-1.5 ${inputClass(Boolean(showError('specialInput')))}`}
                />
                <p id="hint-specialInput" className="mt-1.5 text-xs text-slate-400">
                  At least one special character required.
                </p>
                <FieldError id="error-specialInput" message={showError('specialInput')} />
              </div>
            </div>
          </section>

          {/* Email */}
          <section data-testid="section-email" aria-labelledby="heading-email">
            <div className="mb-4">
              <SectionTitle id="heading-email">Email</SectionTitle>
              <SectionDescription>
                Accepts only a correctly formatted email address: local part, "@" and a domain.
              </SectionDescription>
            </div>
            <div className="mt-4">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={handleTextChange('email')}
                onBlur={handleBlur('email')}
                data-testid="field-email"
                aria-invalid={Boolean(showError('email'))}
                aria-describedby={showError('email') ? 'error-email' : undefined}
                className={`mt-1.5 ${inputClass(Boolean(showError('email')))}`}
              />
              <FieldError id="error-email" message={showError('email')} />
            </div>
          </section>

          {/* Phone */}
          <section data-testid="section-phone" aria-labelledby="heading-phone">
            <div className="mb-4">
              <SectionTitle id="heading-phone">Phone number</SectionTitle>
              <SectionDescription>
                Digits only (spaces and dashes are ignored), between {PHONE_MIN} and {PHONE_MAX}
                digits; alphabetic characters are rejected.
              </SectionDescription>
            </div>
            <div className="mt-4">
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="9876543210"
                value={values.phone}
                onChange={handleTextChange('phone')}
                onBlur={handleBlur('phone')}
                data-testid="field-phone"
                aria-invalid={Boolean(showError('phone'))}
                aria-describedby={showError('phone') ? 'error-phone' : 'hint-phone'}
                className={`mt-1.5 ${inputClass(Boolean(showError('phone')))}`}
              />
              <p id="hint-phone" className="mt-1.5 text-xs text-slate-400">
                Between {PHONE_MIN} and {PHONE_MAX} digits.
              </p>
              <FieldError id="error-phone" message={showError('phone')} />
            </div>
          </section>

          {/* Security */}
          <section data-testid="section-password" aria-labelledby="heading-password">
            <div className="mb-4">
              <SectionTitle id="heading-password">Password &amp; confirmation</SectionTitle>
              <SectionDescription>
                At least 8 characters with one uppercase letter, one lowercase letter, one number
                and one special character. Confirmation must match. Visibility can be toggled.
              </SectionDescription>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="mt-1.5 relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Enter a strong password"
                    value={values.password}
                    onChange={handleTextChange('password')}
                    onBlur={handleBlur('password')}
                    data-testid="field-password"
                    aria-invalid={Boolean(showError('password'))}
                    aria-describedby={
                      showError('password') ? 'error-password' : 'password-rules'
                    }
                    className={`pr-10 ${inputClass(Boolean(showError('password')))}`}
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    data-testid="toggle-password-visibility"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                <ul id="password-rules" className="mt-2 space-y-1" data-testid="password-rules">
                  {PASSWORD_RULES.map((rule) => {
                    const met = rule.test(values.password);
                    return (
                      <li
                        key={rule.id}
                        className={`flex items-center gap-1.5 text-xs ${
                          met ? 'text-emerald-600' : 'text-slate-400'
                        }`}
                        data-testid={`password-rule-${rule.id}`}
                        data-met={met}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {rule.label}
                      </li>
                    );
                  })}
                </ul>
                <FieldError id="error-password" message={showError('password')} />
              </div>

              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-slate-700"
                >
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  value={values.confirmPassword}
                  onChange={handleTextChange('confirmPassword')}
                  onBlur={handleBlur('confirmPassword')}
                  data-testid="field-confirmPassword"
                  aria-invalid={Boolean(showError('confirmPassword'))}
                  aria-describedby={
                    showError('confirmPassword') ? 'error-confirmPassword' : undefined
                  }
                  className={`mt-1.5 ${inputClass(Boolean(showError('confirmPassword')))}`}
                />
                <FieldError id="error-confirmPassword" message={showError('confirmPassword')} />
              </div>
            </div>
          </section>

          {/* Preferences */}
          <section data-testid="section-selections" aria-labelledby="heading-selections">
            <div className="mb-4">
              <SectionTitle id="heading-selections">Selections</SectionTitle>
              <SectionDescription>
                Required radio group, multiple checkbox selection, single dropdown with a default
                placeholder and a multi-select dropdown.
              </SectionDescription>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <fieldset data-testid="field-gender">
                <legend className="text-sm font-medium text-slate-700">
                  Gender <span className="text-red-500">*</span>
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {GENDERS.map((g) => (
                    <label
                      key={g.value}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 has-[:checked]:border-blue-400 has-[:checked]:bg-blue-50"
                    >
                      <input
                        type="radio"
                        name="gender"
                        id={`gender-${g.value}`}
                        value={g.value}
                        checked={values.gender === g.value}
                        onChange={handleGender}
                        onBlur={handleBlur('gender')}
                        data-testid={`gender-${g.value}`}
                        aria-describedby={showError('gender') ? 'error-gender' : undefined}
                        className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      {g.label}
                    </label>
                  ))}
                </div>
                <FieldError id="error-gender" message={showError('gender')} />
              </fieldset>

              <fieldset data-testid="field-skills">
                <legend className="text-sm font-medium text-slate-700">
                  Skills <span className="text-red-500">*</span>
                </legend>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {SKILLS.map((skill) => (
                    <label
                      key={skill}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 has-[:checked]:border-blue-400 has-[:checked]:bg-blue-50"
                    >
                      <input
                        type="checkbox"
                        name="skills"
                        id={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                        value={skill}
                        checked={values.skills.includes(skill)}
                        onChange={handleSkill}
                        onBlur={handleBlur('skills')}
                        data-testid={`skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
                        aria-describedby={showError('skills') ? 'error-skills' : undefined}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      {skill}
                    </label>
                  ))}
                </div>
                <FieldError id="error-skills" message={showError('skills')} />
              </fieldset>

              <div>
                <label htmlFor="country" className="block text-sm font-medium text-slate-700">
                  Country <span className="text-red-500">*</span>
                </label>
                <select
                  id="country"
                  name="country"
                  value={values.country}
                  onChange={(e) => {
                    setValue('country', e.target.value);
                    setTouched((prev) => ({ ...prev, country: true }));
                  }}
                  onBlur={handleBlur('country')}
                  data-testid="field-country"
                  aria-invalid={Boolean(showError('country'))}
                  aria-describedby={showError('country') ? 'error-country' : undefined}
                  className={`mt-1.5 ${inputClass(Boolean(showError('country')))}`}
                >
                  <option value="">Select a country</option>
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country} data-testid={`country-${country}`}>
                      {country}
                    </option>
                  ))}
                </select>
                <FieldError id="error-country" message={showError('country')} />
              </div>

              <div>
                <label htmlFor="department" className="block text-sm font-medium text-slate-700">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  id="department"
                  name="department"
                  multiple
                  size={4}
                  value={values.department}
                  onChange={handleDepartment}
                  onBlur={handleBlur('department')}
                  data-testid="field-department"
                  aria-invalid={Boolean(showError('department'))}
                  aria-describedby={showError('department') ? 'error-department' : 'hint-department'}
                  className={`mt-1.5 ${inputClass(Boolean(showError('department')))}`}
                >
                  <option value="">Select departments</option>
                  {DEPARTMENTS.map((department) => (
                    <option
                      key={department}
                      value={department}
                      data-testid={`department-${department.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {department}
                    </option>
                  ))}
                </select>
                <p id="hint-department" className="mt-1.5 text-xs text-slate-400">
                  Hold Ctrl (or Cmd) to select multiple departments.
                </p>
                <FieldError id="error-department" message={showError('department')} />
              </div>
            </div>
          </section>

          {/* Dates */}
          <section data-testid="section-dates" aria-labelledby="heading-dates">
            <div className="mb-4">
              <SectionTitle id="heading-dates">Dates</SectionTitle>
              <SectionDescription>
                Date of birth must be a past date; appointment date must be in the future.
              </SectionDescription>
            </div>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="dob" className="block text-sm font-medium text-slate-700">
                  Date of Birth <span className="text-red-500">*</span>
                </label>
                <input
                  id="dob"
                  name="dob"
                  type="date"
                  max={todayISO}
                  value={values.dob}
                  onChange={(e) => {
                    setValue('dob', e.target.value);
                    setTouched((prev) => ({ ...prev, dob: true }));
                  }}
                  onBlur={handleBlur('dob')}
                  data-testid="field-dob"
                  aria-invalid={Boolean(showError('dob'))}
                  aria-describedby={showError('dob') ? 'error-dob' : undefined}
                  className={`mt-1.5 ${inputClass(Boolean(showError('dob')))}`}
                />
                <FieldError id="error-dob" message={showError('dob')} />
              </div>

              <div>
                <label htmlFor="appointmentDate" className="block text-sm font-medium text-slate-700">
                  Appointment Date <span className="text-red-500">*</span>
                </label>
                <input
                  id="appointmentDate"
                  name="appointmentDate"
                  type="date"
                  min={tomorrowISO}
                  value={values.appointmentDate}
                  onChange={(e) => {
                    setValue('appointmentDate', e.target.value);
                    setTouched((prev) => ({ ...prev, appointmentDate: true }));
                  }}
                  onBlur={handleBlur('appointmentDate')}
                  data-testid="field-appointmentDate"
                  aria-invalid={Boolean(showError('appointmentDate'))}
                  aria-describedby={showError('appointmentDate') ? 'error-appointmentDate' : undefined}
                  className={`mt-1.5 ${inputClass(Boolean(showError('appointmentDate')))}`}
                />
                <FieldError id="error-appointmentDate" message={showError('appointmentDate')} />
              </div>
            </div>
          </section>

          {/* Address + terms */}
          <section data-testid="section-additional" aria-labelledby="heading-additional">
            <div className="mb-4">
              <SectionTitle id="heading-additional">Additional information</SectionTitle>
              <SectionDescription>
                Free-text address with length limits and a required terms checkbox.
              </SectionDescription>
            </div>
            <div className="mt-4 space-y-5">
              <div>
                <label htmlFor="address" className="block text-sm font-medium text-slate-700">
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  placeholder="Street, city, postal code"
                  value={values.address}
                  onChange={handleTextChange('address')}
                  onBlur={handleBlur('address')}
                  data-testid="field-address"
                  aria-invalid={Boolean(showError('address'))}
                  aria-describedby={showError('address') ? 'error-address' : 'hint-address'}
                  className={`mt-1.5 ${inputClass(Boolean(showError('address')))}`}
                />
                <p id="hint-address" className="mt-1.5 text-xs text-slate-400">
                  Between {ADDRESS_MIN} and {ADDRESS_MAX} characters.
                  {values.address.trim().length > 0 &&
                    ` (${values.address.trim().length}/${ADDRESS_MAX})`}
                </p>
                <FieldError id="error-address" message={showError('address')} />
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-sm text-slate-700" htmlFor="terms">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    data-testid="field-terms"
                    checked={values.terms}
                    onChange={(e) => {
                      setValue('terms', e.target.checked);
                      setTouched((prev) => ({ ...prev, terms: true }));
                    }}
                    aria-describedby={showError('terms') ? 'error-terms' : undefined}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>
                    I accept the Terms and Conditions <span className="text-red-500">*</span>
                  </span>
                </label>
                <FieldError id="error-terms" message={showError('terms')} />
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row">
            <button
              type="submit"
              data-testid="submit-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <Send className="h-4 w-4" />
              Submit
            </button>
            <button
              type="button"
              onClick={handleReset}
              data-testid="reset-button"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* Scenario reference */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5 sm:px-10">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Suggested validation scenarios
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Ready-made positive, negative and boundary cases for manual runs or automation scripts.
          </p>
        </div>
        <div className="grid gap-4 px-6 py-6 sm:px-10 lg:grid-cols-3">
          {SCENARIOS.map((group) => (
            <div key={group.kind} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
              <span
                className={`inline-block rounded-full border px-2.5 py-1 text-[11px] font-semibold ${group.tone}`}
              >
                {group.kind}
              </span>
              <ul className="mt-3 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
