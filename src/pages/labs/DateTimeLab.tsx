import { useState, type ChangeEvent, type ReactNode } from 'react';
import {
  CalendarClock,
  CalendarDays,
  CalendarRange,
  Clock3,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

type TimeFormat = '24-hour' | '12-hour';

interface DateRules {
  minDate: string;
  maxDate: string;
  blockPast: boolean;
  blockFuture: boolean;
  today: string;
}

const fieldClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700';
const sectionClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6';

function toLocalDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftDate(value: string, days: number) {
  const [year, month, day] = value.split('-').map(Number);
  const result = new Date(year, month - 1, day + days);
  return toLocalDateInputValue(result);
}

function formatDate(value: string) {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(year, month - 1, day));
}

function formatTime(value: string, format: TimeFormat) {
  if (!value) return '';
  const [hours, minutes] = value.split(':').map(Number);
  if (format === '24-hour') return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;
  return `${String(displayHour).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

function formatDateTime(value: string, format: TimeFormat) {
  if (!value) return '';
  const [date, time] = value.split('T');
  return `${formatDate(date)} at ${formatTime(time, format)}`;
}

function getAllowedBounds(rules: DateRules) {
  const minDate = rules.blockPast
    ? rules.minDate && rules.minDate > rules.today ? rules.minDate : rules.today
    : rules.minDate;
  const maxDate = rules.blockFuture
    ? rules.maxDate && rules.maxDate < rules.today ? rules.maxDate : rules.today
    : rules.maxDate;
  return { minDate, maxDate };
}

function getBoundsError(rules: DateRules) {
  if (rules.minDate && rules.maxDate && rules.minDate > rules.maxDate) {
    return 'Minimum date must be on or before maximum date.';
  }
  const { minDate, maxDate } = getAllowedBounds(rules);
  if (minDate && maxDate && minDate > maxDate) {
    return 'No dates are available with the current restrictions. Adjust the limits and try again.';
  }
  return '';
}

function validateDate(value: string, rules: DateRules) {
  if (!value) return 'Date is required.';
  const boundsError = getBoundsError(rules);
  if (boundsError) return boundsError;
  const { minDate, maxDate } = getAllowedBounds(rules);
  if (minDate && value < minDate) return `Select a date on or after ${formatDate(minDate)}.`;
  if (maxDate && value > maxDate) return `Select a date on or before ${formatDate(maxDate)}.`;
  return '';
}

function validateDateTimeValue(value: string, rules: DateRules) {
  if (!value) return 'Date and time are required.';
  const date = value.split('T')[0];
  return validateDate(date, rules).replace(/^Date is required\.$/, 'Date and time are required.');
}

export default function DateTimeLab() {
  const today = toLocalDateInputValue(new Date());
  const tomorrow = shiftDate(today, 1);
  const yesterday = shiftDate(today, -1);
  const [selectedDate, setSelectedDate] = useState('');
  const [dateTouched, setDateTouched] = useState(false);
  const [dateError, setDateError] = useState('');
  const [minDate, setMinDate] = useState('');
  const [maxDate, setMaxDate] = useState('');
  const [blockPast, setBlockPast] = useState(false);
  const [blockFuture, setBlockFuture] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [rangeError, setRangeError] = useState('');
  const [time, setTime] = useState('');
  const [timeTouched, setTimeTouched] = useState(false);
  const [timeError, setTimeError] = useState('');
  const [timeFormat, setTimeFormat] = useState<TimeFormat>('24-hour');
  const [dateTime, setDateTime] = useState('');
  const [dateTimeError, setDateTimeError] = useState('');

  const rules: DateRules = { minDate, maxDate, blockPast, blockFuture, today };
  const allowedBounds = getAllowedBounds(rules);
  const boundsError = getBoundsError(rules);

  const updateRestrictions = (
    next: Partial<Pick<DateRules, 'minDate' | 'maxDate' | 'blockPast' | 'blockFuture'>>
  ) => {
    const updatedRules = { ...rules, ...next };
    const boundsError = getBoundsError(updatedRules);
    setDateError(
      boundsError
        ? boundsError
        : selectedDate
          ? validateDate(selectedDate, updatedRules)
          : ''
    );
    let updatedRangeError = startDate ? validateDate(startDate, updatedRules) : '';
    if (!updatedRangeError && endDate) updatedRangeError = validateDate(endDate, updatedRules);
    if (!updatedRangeError && startDate && endDate && endDate < startDate) {
      updatedRangeError = 'End date must be on or after the start date.';
    }
    setRangeError(updatedRangeError);
    if (dateTime) setDateTimeError(validateDateTimeValue(dateTime, updatedRules));
    if (!boundsError && selectedDate && validateDate(selectedDate, updatedRules)) {
      setDateTouched(true);
    }
  };

  const selectDate = (value: string) => {
    setSelectedDate(value);
    setDateTouched(true);
    setDateError(validateDate(value, rules));
  };

  const updateRangeDate = (field: 'start' | 'end', value: string) => {
    const nextStart = field === 'start' ? value : startDate;
    const nextEnd = field === 'end' ? value : endDate;
    if (field === 'start') setStartDate(value);
    else setEndDate(value);

    if (value) {
      const restrictionError = validateDate(value, rules);
      if (restrictionError) {
        setRangeError(restrictionError);
        return;
      }
    }
    if (nextStart && nextEnd && nextEnd < nextStart) {
      setRangeError('End date must be on or after the start date.');
      return;
    }
    setRangeError('');
  };

  const updateDateTime = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setDateTime(value);
    setDateTimeError(value ? validateDateTimeValue(value, rules) : '');
  };

  const clearDate = () => {
    setSelectedDate('');
    setDateTouched(true);
    setDateError('Date is required.');
  };

  const resetRange = () => {
    setStartDate('');
    setEndDate('');
    setRangeError('');
  };

  const showDateBoundary = (value: string) => {
    if (!value) {
      setDateError('Set a minimum or maximum date in Date restrictions first.');
      setDateTouched(true);
      return;
    }
    selectDate(value);
  };

  const showInvalidRange = () => {
    setStartDate(tomorrow);
    setEndDate(today);
    setRangeError('End date must be on or after the start date.');
  };

  const showEmptyDateAndTime = () => {
    setSelectedDate('');
    setDateTouched(true);
    setDateError('Date is required.');
    setTime('');
    setTimeTouched(true);
    setTimeError('Time is required.');
    setDateTime('');
    setDateTimeError('Date and time are required.');
    resetRange();
  };

  const resetAll = () => {
    setSelectedDate('');
    setDateTouched(false);
    setDateError('');
    setMinDate('');
    setMaxDate('');
    setBlockPast(false);
    setBlockFuture(false);
    resetRange();
    setTime('');
    setTimeTouched(false);
    setTimeError('');
    setTimeFormat('24-hour');
    setDateTime('');
    setDateTimeError('');
  };

  const validateDateSelection = () => {
    setDateTouched(true);
    setDateError(validateDate(selectedDate, rules));
  };

  const validateTimeSelection = () => {
    setTimeTouched(true);
    setTimeError(time ? '' : 'Time is required.');
  };

  const validateDateTimeSelection = () => {
    setDateTimeError(validateDateTimeValue(dateTime, rules));
  };

  return (
    <div className="space-y-7" data-testid="date-time-lab-page">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
            <CalendarClock className="h-4 w-4" />
            QA Automation Playground
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Date &amp; Time Lab</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Practise date selection, boundary rules, date ranges, time formats and combined date-time validation.
          </p>
        </div>
        <button
          type="button"
          data-testid="reset-date-time"
          onClick={resetAll}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          Reset Date &amp; Time
        </button>
      </header>

      <section className={sectionClass} aria-labelledby="date-picker-heading">
        <SectionHeading
          icon={<CalendarDays className="h-5 w-5" />}
          title="Date picker"
          description="Choose a date, check the selected value, and validate required and restricted dates."
          id="date-picker-heading"
        />
        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.8fr)]">
          <div>
            <label htmlFor="date-input" className={labelClass}>Select a date <span className="text-red-500">*</span></label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="date-input"
                data-testid="date-input"
                type="date"
                value={selectedDate}
                min={allowedBounds.minDate || undefined}
                max={allowedBounds.maxDate || undefined}
                required
                aria-invalid={Boolean(dateError)}
                aria-describedby="date-validation-message"
                onChange={(event) => selectDate(event.target.value)}
                onBlur={() => {
                  if (dateTouched && !selectedDate) setDateError('Date is required.');
                }}
                className={fieldClass}
              />
              <button
                type="button"
                data-testid="date-clear-button"
                onClick={clearDate}
                className="shrink-0 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Clear date
              </button>
            </div>
            <p
              id="date-validation-message"
              data-testid="date-validation-message"
              role={dateError ? 'alert' : undefined}
              aria-live="polite"
              className={`mt-2 min-h-5 text-sm ${dateError ? 'text-red-600' : 'text-slate-500'}`}
            >
              {dateError || (selectedDate ? `Selected: ${formatDate(selectedDate)}` : 'No date selected.')}
            </p>
            <button type="button" onClick={validateDateSelection} className="mt-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
              Validate date
            </button>
          </div>
          <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
            <p className="text-sm font-bold text-slate-800">Boundary scenarios</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Try dates around today and configured limits. Restrictions are also enforced on the picker.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <ScenarioButton onClick={() => selectDate(yesterday)}>Yesterday</ScenarioButton>
              <ScenarioButton onClick={() => selectDate(today)}>Today</ScenarioButton>
              <ScenarioButton onClick={() => selectDate(tomorrow)}>Tomorrow</ScenarioButton>
              <ScenarioButton onClick={() => showDateBoundary(allowedBounds.minDate)}>Minimum allowed</ScenarioButton>
              <ScenarioButton onClick={() => showDateBoundary(allowedBounds.maxDate)}>Maximum allowed</ScenarioButton>
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="date-restrictions-heading">
        <SectionHeading
          icon={<CalendarRange className="h-5 w-5" />}
          title="Date restrictions"
          description="Set custom inclusive date limits and optionally block dates before or after today."
          id="date-restrictions-heading"
        />
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="min-date-input" className={labelClass}>Minimum allowed date</label>
            <input
              id="min-date-input"
              data-testid="min-date-input"
              type="date"
              value={minDate}
              onChange={(event) => {
                setMinDate(event.target.value);
                updateRestrictions({ minDate: event.target.value });
              }}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="max-date-input" className={labelClass}>Maximum allowed date</label>
            <input
              id="max-date-input"
              data-testid="max-date-input"
              type="date"
              value={maxDate}
              onChange={(event) => {
                setMaxDate(event.target.value);
                updateRestrictions({ maxDate: event.target.value });
              }}
              className={fieldClass}
            />
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 px-3.5 py-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={blockPast}
              onChange={(event) => {
                setBlockPast(event.target.checked);
                updateRestrictions({ blockPast: event.target.checked });
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span><span className="font-semibold">Prevent past dates</span><span className="mt-0.5 block text-xs text-slate-500">Today is the earliest selectable date.</span></span>
          </label>
          <label className="flex items-start gap-2.5 rounded-lg border border-slate-200 px-3.5 py-3 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={blockFuture}
              onChange={(event) => {
                setBlockFuture(event.target.checked);
                updateRestrictions({ blockFuture: event.target.checked });
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <span><span className="font-semibold">Prevent future dates</span><span className="mt-0.5 block text-xs text-slate-500">Today is the latest selectable date.</span></span>
          </label>
        </div>
        {boundsError && (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {boundsError}
          </p>
        )}
        <p className="mt-3 text-xs text-slate-500">
          Active allowed range: <span className="font-semibold text-slate-700">{allowedBounds.minDate ? formatDate(allowedBounds.minDate) : 'no minimum'}</span>
          {' – '}
          <span className="font-semibold text-slate-700">{allowedBounds.maxDate ? formatDate(allowedBounds.maxDate) : 'no maximum'}</span>
        </p>
      </section>

      <section className={sectionClass} aria-labelledby="date-range-heading">
        <SectionHeading
          icon={<CalendarRange className="h-5 w-5" />}
          title="Date range"
          description="Choose a start and end date. The end date cannot be earlier than the start date."
          id="date-range-heading"
        />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="start-date-input" className={labelClass}>Start date</label>
            <input
              id="start-date-input"
              data-testid="start-date-input"
              type="date"
              value={startDate}
              min={allowedBounds.minDate || undefined}
              max={allowedBounds.maxDate || undefined}
              onChange={(event) => updateRangeDate('start', event.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="end-date-input" className={labelClass}>End date</label>
            <input
              id="end-date-input"
              data-testid="end-date-input"
              type="date"
              value={endDate}
              min={startDate || allowedBounds.minDate || undefined}
              max={allowedBounds.maxDate || undefined}
              onChange={(event) => updateRangeDate('end', event.target.value)}
              className={fieldClass}
            />
          </div>
        </div>
        {rangeError && <p className="mt-3 text-sm text-red-600" role="alert">{rangeError}</p>}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <p className="text-sm text-slate-600" aria-live="polite">
            {startDate && endDate && !rangeError
              ? <><span className="font-semibold text-slate-800">Selected range:</span> {formatDate(startDate)} – {formatDate(endDate)}</>
              : startDate || endDate
                ? 'Complete both dates to display a valid range.'
                : 'No date range selected.'}
          </p>
          <button type="button" onClick={resetRange} className="text-sm font-semibold text-blue-700 hover:text-blue-800">
            Reset range
          </button>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="time-picker-heading">
        <SectionHeading
          icon={<Clock3 className="h-5 w-5" />}
          title="Time picker"
          description="Choose hours and minutes, then switch the displayed time between 12-hour and 24-hour formats."
          id="time-picker-heading"
        />
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="time-input" className={labelClass}>Select a time <span className="text-red-500">*</span></label>
            <input
              id="time-input"
              data-testid="time-input"
              type="time"
              value={time}
              required
              aria-invalid={Boolean(timeError)}
              aria-describedby="time-validation-message"
              onChange={(event) => {
                setTime(event.target.value);
                if (timeTouched) setTimeError(event.target.value ? '' : 'Time is required.');
              }}
              onBlur={() => {
                if (timeTouched && !time) setTimeError('Time is required.');
              }}
              className={fieldClass}
            />
            <p
              id="time-validation-message"
              data-testid="time-validation-message"
              role={timeError ? 'alert' : undefined}
              aria-live="polite"
              className={`mt-2 min-h-5 text-sm ${timeError ? 'text-red-600' : 'text-slate-500'}`}
            >
              {timeError || (time ? `Selected time: ${formatTime(time, timeFormat)}` : 'No time selected.')}
            </p>
            <button type="button" onClick={validateTimeSelection} className="mt-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
              Validate time
            </button>
          </div>
          <div>
            <label htmlFor="time-format-select" className={labelClass}>Display format</label>
            <select
              id="time-format-select"
              data-testid="time-format-select"
              value={timeFormat}
              onChange={(event) => setTimeFormat(event.target.value as TimeFormat)}
              className={fieldClass}
            >
              <option value="24-hour">24-hour (14:30)</option>
              <option value="12-hour">12-hour (02:30 PM)</option>
            </select>
            <div className="mt-3 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-900">
              <span className="font-semibold">Formatted time:</span>{' '}
              {time ? formatTime(time, timeFormat) : <span className="text-blue-700">Select a time to preview.</span>}
            </div>
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="datetime-heading">
        <SectionHeading
          icon={<CalendarDays className="h-5 w-5" />}
          title="Date and time combination"
          description="Select both values together with the browser's local datetime picker."
          id="datetime-heading"
        />
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="datetime-input" className={labelClass}>Date and time <span className="text-red-500">*</span></label>
            <input
              id="datetime-input"
              data-testid="datetime-input"
              type="datetime-local"
              value={dateTime}
              min={allowedBounds.minDate ? `${allowedBounds.minDate}T00:00` : undefined}
              max={allowedBounds.maxDate ? `${allowedBounds.maxDate}T23:59` : undefined}
              required
              aria-invalid={Boolean(dateTimeError)}
              onChange={updateDateTime}
              className={fieldClass}
            />
            {dateTimeError && <p className="mt-2 text-sm text-red-600" role="alert">{dateTimeError}</p>}
          </div>
          <div className="flex flex-col justify-between gap-3">
            <div className="rounded-xl bg-slate-50 px-4 py-3 text-sm" aria-live="polite">
              <span className="font-semibold text-slate-800">Formatted date and time:</span>
              <p className="mt-1 text-slate-600">{dateTime ? formatDateTime(dateTime, timeFormat) : 'No date and time selected.'}</p>
            </div>
            <button
              type="button"
              onClick={validateDateTimeSelection}
              className="self-start rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Validate date and time
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-violet-100 bg-gradient-to-r from-violet-50 to-blue-50 p-5 sm:p-6" aria-labelledby="boundary-scenarios-heading">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
          <div className="min-w-0 flex-1">
            <h2 id="boundary-scenarios-heading" className="font-bold text-slate-900">Boundary test shortcuts</h2>
            <p className="mt-1 text-sm leading-5 text-slate-600">Trigger edge cases quickly, including reversed ranges and empty required values.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <ScenarioButton onClick={() => showInvalidRange()}>Show invalid date range</ScenarioButton>
              <ScenarioButton onClick={showEmptyDateAndTime}>Show empty date and time</ScenarioButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  icon,
  title,
  description,
  id,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  id: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">{icon}</div>
      <div>
        <h2 id={id} className="text-lg font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function ScenarioButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-700"
    >
      {children}
    </button>
  );
}
