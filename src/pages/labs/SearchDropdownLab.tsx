import { useMemo, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

interface SampleRecord {
  id: string;
  name: string;
  role: string;
  department: string;
  location: string;
}

const SAMPLE_RECORDS: SampleRecord[] = [
  { id: 'QA-1001', name: 'Aarav Sharma', role: 'QA Engineer', department: 'Quality Assurance', location: 'Bengaluru' },
  { id: 'QA-1002', name: 'Mia Chen', role: 'Frontend Developer', department: 'Engineering', location: 'Toronto' },
  { id: 'QA-1003', name: 'Noah Williams', role: 'Product Designer', department: 'Design', location: 'Austin' },
  { id: 'QA-1004', name: 'Priya Patel', role: 'Automation Engineer', department: 'Quality Assurance', location: 'Pune' },
  { id: 'QA-1005', name: 'Lucas Martin', role: 'Backend Developer', department: 'Engineering', location: 'Montreal' },
  { id: 'QA-1006', name: 'Sofia Garcia', role: 'Product Manager', department: 'Product', location: 'Madrid' },
  { id: 'QA-1007', name: 'Ethan Brown', role: 'Support Specialist', department: 'Customer Success', location: 'Seattle' },
  { id: 'QA-1008', name: 'Ananya Iyer', role: 'UX Researcher', department: 'Design', location: 'Chennai' },
  { id: 'QA-1009', name: 'Oliver Wilson', role: 'QA Analyst', department: 'Quality Assurance', location: 'London' },
  { id: 'QA-1010', name: 'Isabella Rossi', role: 'Data Analyst', department: 'Analytics', location: 'Milan' },
  { id: 'QA-1011', name: 'Kabir Mehta', role: 'DevOps Engineer', department: 'Engineering', location: 'Hyderabad' },
  { id: 'QA-1012', name: 'Amelia Johnson', role: 'Content Strategist', department: 'Marketing', location: 'Chicago' },
  { id: 'QA-1013', name: 'Arjun Nair', role: 'Security Engineer', department: 'Security', location: 'Kochi' },
  { id: 'QA-1014', name: 'Chloe Dubois', role: 'Visual Designer', department: 'Design', location: 'Paris' },
  { id: 'QA-1015', name: 'Mateo Silva', role: 'Account Manager', department: 'Sales', location: 'Lisbon' },
  { id: 'QA-1016', name: 'Zara Khan', role: 'QA Engineer', department: 'Quality Assurance', location: 'Delhi' },
  { id: 'QA-1017', name: 'James Taylor', role: 'Technical Writer', department: 'Engineering', location: 'Dublin' },
  { id: 'QA-1018', name: 'Mei Tanaka', role: 'Mobile Developer', department: 'Engineering', location: 'Tokyo' },
  { id: 'QA-1019', name: 'Leo Anderson', role: 'Customer Success Manager', department: 'Customer Success', location: 'Melbourne' },
  { id: 'QA-1020', name: 'Diya Reddy', role: 'Business Analyst', department: 'Product', location: 'Mumbai' },
  { id: 'QA-1021', name: 'Benjamin Lee', role: 'Data Engineer', department: 'Analytics', location: 'Singapore' },
  { id: 'QA-1022', name: 'Nina Petrova', role: 'Project Manager', department: 'Operations', location: 'Prague' },
  { id: 'QA-1023', name: 'Samuel Okafor', role: 'Cloud Engineer', department: 'Engineering', location: 'Lagos' },
  { id: 'QA-1024', name: 'Elena Fischer', role: 'People Partner', department: 'People', location: 'Berlin' },
];

const AUTOCOMPLETE_OPTIONS = [
  'Aarav Sharma',
  'Ananya Iyer',
  'Amelia Johnson',
  'Arjun Nair',
  'Benjamin Lee',
  'Chloe Dubois',
  'Diya Reddy',
  'Ethan Brown',
  'Isabella Rossi',
  'James Taylor',
  'Kabir Mehta',
  'Leo Anderson',
  'Mia Chen',
  'Mei Tanaka',
  'Nina Petrova',
  'Noah Williams',
  'Oliver Wilson',
  'Priya Patel',
  'Samuel Okafor',
  'Sofia Garcia',
  'Zara Khan',
];

const SINGLE_SELECT_OPTIONS = ['Bug report', 'Feature request', 'Account question', 'Billing question', 'Other'];
const MULTI_SELECT_OPTIONS = ['Accessibility', 'API testing', 'Browser compatibility', 'Forms', 'Mobile testing', 'Performance', 'Regression', 'Security'];

const LOCATIONS: Record<string, Record<string, string[]>> = {
  Australia: {
    'New South Wales': ['Newcastle', 'Sydney', 'Wollongong'],
    Victoria: ['Geelong', 'Melbourne', 'Ballarat'],
  },
  Canada: {
    Alberta: ['Calgary', 'Edmonton'],
    'British Columbia': ['Kelowna', 'Vancouver', 'Victoria'],
    Ontario: ['Ottawa', 'Toronto', 'Waterloo'],
  },
  India: {
    Karnataka: ['Bengaluru', 'Mysuru'],
    Maharashtra: ['Mumbai', 'Nagpur', 'Pune'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  },
  'United States': {
    California: ['Los Angeles', 'Sacramento', 'San Francisco'],
    'New York': ['Albany', 'Buffalo', 'New York City'],
    Texas: ['Austin', 'Dallas', 'Houston'],
  },
};

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100';
const labelClass = 'mb-1.5 block text-sm font-semibold text-slate-700';
const sectionClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6';

export default function SearchDropdownLab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [autocompleteQuery, setAutocompleteQuery] = useState('');
  const [autocompleteFocused, setAutocompleteFocused] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [selectedSuggestion, setSelectedSuggestion] = useState('');
  const [singleSelection, setSingleSelection] = useState('');
  const [singleSelectionError, setSingleSelectionError] = useState('');
  const [multiSelection, setMultiSelection] = useState<string[]>([]);
  const [multiDropdownOpen, setMultiDropdownOpen] = useState(false);
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');

  const matchingRecords = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return SAMPLE_RECORDS;
    return SAMPLE_RECORDS.filter((record) =>
      [record.id, record.name, record.role, record.department, record.location]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const matchingSuggestions = useMemo(() => {
    const query = autocompleteQuery.trim().toLowerCase();
    if (!query) return [];
    return AUTOCOMPLETE_OPTIONS
      .filter((name) => name.toLowerCase().includes(query))
      .slice(0, 8);
  }, [autocompleteQuery]);

  const countries = Object.keys(LOCATIONS);
  const states = country ? Object.keys(LOCATIONS[country]) : [];
  const cities = country && state ? LOCATIONS[country][state] ?? [] : [];

  const validateSingleSelection = () => {
    setSingleSelectionError(singleSelection ? '' : 'Please select an option.');
  };

  const selectAutocompleteOption = (option: string) => {
    setAutocompleteQuery(option);
    setSelectedSuggestion(option);
    setActiveSuggestion(-1);
    setAutocompleteFocused(false);
  };

  const handleAutocompleteKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setAutocompleteFocused(true);
      if (matchingSuggestions.length > 0) {
        setActiveSuggestion((current) => (current + 1) % matchingSuggestions.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setAutocompleteFocused(true);
      if (matchingSuggestions.length > 0) {
        setActiveSuggestion((current) =>
          current <= 0 ? matchingSuggestions.length - 1 : current - 1
        );
      }
    } else if (event.key === 'Enter') {
      if (!autocompleteFocused || matchingSuggestions.length === 0) return;
      event.preventDefault();
      const option = matchingSuggestions[activeSuggestion >= 0 ? activeSuggestion : 0];
      selectAutocompleteOption(option);
    } else if (event.key === 'Escape') {
      setAutocompleteFocused(false);
      setActiveSuggestion(-1);
    }
  };

  const toggleMultiSelection = (option: string) => {
    setMultiSelection((current) =>
      current.includes(option)
        ? current.filter((value) => value !== option)
        : [...current, option]
    );
  };

  const resetDependentSelections = () => {
    setCountry('');
    setState('');
    setCity('');
  };

  return (
    <div className="space-y-7" data-testid="search-dropdown-lab-page">
      <header>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
          <Search className="h-4 w-4" />
          QA Automation Playground
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Search &amp; Dropdown Lab</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Practise record search, keyboard-friendly autocomplete, single and multi-select controls, and dependent location fields.
        </p>
      </header>

      <section className={sectionClass} aria-labelledby="basic-search-heading">
        <SectionHeading
          title="Basic search"
          description="Search 24 local sample records by name, ID, role, department or location."
          id="basic-search-heading"
        />
        <div className="mt-5">
          <label htmlFor="search-input" className={labelClass}>Search records</label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="search-input"
              data-testid="search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Try a name, role or location"
              aria-controls="search-results-list"
              className={`${inputClass} pl-9 pr-24`}
            />
            <button
              type="button"
              data-testid="clear-search-button"
              onClick={() => setSearchQuery('')}
              disabled={!searchQuery}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear search
            </button>
          </div>
          <div
            id="search-results-list"
            data-testid="search-results"
            className="mt-4"
            aria-live="polite"
            aria-relevant="additions text"
          >
            <p className="mb-3 text-xs text-slate-500" aria-label={`${matchingRecords.length} matching records`}>
              {matchingRecords.length} {matchingRecords.length === 1 ? 'result' : 'results'}
              {searchQuery.trim() ? ` for “${searchQuery.trim()}”` : ''}
            </p>
            {matchingRecords.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {matchingRecords.map((record) => (
                  <li key={record.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-slate-900">{record.name}</h3>
                        <p className="mt-1 text-sm text-slate-600">{record.role}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700">{record.id}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <span className="rounded-md bg-white px-2 py-1 text-xs text-slate-600">{record.department}</span>
                      <span className="rounded-md bg-white px-2 py-1 text-xs text-slate-600">{record.location}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-9 text-center" role="status">
                <Search className="mx-auto h-8 w-8 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-800">No results found</p>
                <p className="mt-1 text-sm text-slate-500">Try another search term or clear your search.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="autocomplete-heading">
        <SectionHeading
          title="Autocomplete"
          description="Type to find a person. Use the arrow keys to move, Enter to select, and Escape to close suggestions."
          id="autocomplete-heading"
        />
        <div className="mt-5 max-w-2xl">
          <label htmlFor="autocomplete-input" className={labelClass}>Find a person</label>
          <div className="relative">
            <input
              id="autocomplete-input"
              data-testid="autocomplete-input"
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={autocompleteFocused}
              aria-controls="autocomplete-listbox"
              aria-activedescendant={activeSuggestion >= 0 ? `autocomplete-option-${activeSuggestion}` : undefined}
              value={autocompleteQuery}
              onFocus={() => setAutocompleteFocused(true)}
              onBlur={() => setAutocompleteFocused(false)}
              onChange={(event) => {
                setAutocompleteQuery(event.target.value);
                setActiveSuggestion(-1);
                setSelectedSuggestion('');
                setAutocompleteFocused(true);
              }}
              onKeyDown={handleAutocompleteKeyDown}
              placeholder="Start typing a name"
              className={inputClass}
            />
            {autocompleteQuery && (
              <button
                type="button"
                aria-label="Clear autocomplete search"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setAutocompleteQuery('');
                  setSelectedSuggestion('');
                  setActiveSuggestion(-1);
                  setAutocompleteFocused(true);
                }}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            {autocompleteFocused && (
              <div
                id="autocomplete-listbox"
                data-testid="autocomplete-suggestions"
                role={autocompleteQuery.trim() ? 'listbox' : undefined}
                aria-label="Autocomplete suggestions"
                className="absolute inset-x-0 top-full z-20 mt-1 max-h-64 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
              >
                {!autocompleteQuery.trim() ? (
                  <p className="px-3 py-3 text-sm text-slate-500" role="status">Start typing to see suggestions.</p>
                ) : matchingSuggestions.length === 0 ? (
                  <p className="px-3 py-3 text-sm text-slate-500" role="status">No matching suggestions.</p>
                ) : (
                  matchingSuggestions.map((option, index) => (
                    <button
                      key={option}
                      id={`autocomplete-option-${index}`}
                      type="button"
                      role="option"
                      aria-selected={activeSuggestion === index}
                      data-testid="autocomplete-option"
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActiveSuggestion(index)}
                      onClick={() => selectAutocompleteOption(option)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${activeSuggestion === index ? 'bg-blue-50 text-blue-800' : 'text-slate-700 hover:bg-slate-50'}`}
                    >
                      {option}
                      {activeSuggestion === index && <span className="text-xs text-blue-600">Enter</span>}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
          <p className="mt-2 min-h-5 text-sm text-slate-500" aria-live="polite">
            {selectedSuggestion ? `Selected suggestion: ${selectedSuggestion}` : 'Suggestions match names without regard to case.'}
          </p>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className={sectionClass} aria-labelledby="single-select-heading">
          <SectionHeading
            title="Single-select dropdown"
            description="Choose one request type. The field is required and can be cleared to test validation."
            id="single-select-heading"
          />
          <div className="mt-5">
            <label htmlFor="single-select-dropdown" className={labelClass}>Request type <span className="text-red-500">*</span></label>
            <select
              id="single-select-dropdown"
              data-testid="single-select-dropdown"
              value={singleSelection}
              required
              aria-invalid={Boolean(singleSelectionError)}
              aria-describedby="dropdown-validation-message"
              onChange={(event) => {
                setSingleSelection(event.target.value);
                if (event.target.value) setSingleSelectionError('');
              }}
              onBlur={() => {
                if (!singleSelection) setSingleSelectionError('Please select an option.');
              }}
              className={inputClass}
            >
              <option value="">Select a request type</option>
              {SINGLE_SELECT_OPTIONS.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button type="button" onClick={validateSingleSelection} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                Validate selection
              </button>
              <button
                type="button"
                onClick={() => {
                  setSingleSelection('');
                  setSingleSelectionError('Please select an option.');
                }}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Clear selection
              </button>
            </div>
            <p
              id="dropdown-validation-message"
              data-testid="dropdown-validation-message"
              role={singleSelectionError ? 'alert' : undefined}
              aria-live="polite"
              className={`mt-3 min-h-5 text-sm ${singleSelectionError ? 'text-red-600' : 'text-slate-500'}`}
            >
              {singleSelectionError || (singleSelection ? `Selected: ${singleSelection}` : 'Choose an option to continue.')}
            </p>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="multi-select-heading">
          <SectionHeading
            title="Multi-select dropdown"
            description="Select several testing topics, remove chips individually, or clear the whole selection."
            id="multi-select-heading"
          />
          <div className="relative mt-5">
            <label className={labelClass}>Testing topics</label>
            <button
              type="button"
              data-testid="multi-select-dropdown"
              aria-haspopup="listbox"
              aria-expanded={multiDropdownOpen}
              aria-label={`Testing topics, ${multiSelection.length} selected`}
              onClick={() => setMultiDropdownOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setMultiDropdownOpen(false);
              }}
              className={`${inputClass} flex items-center justify-between text-left`}
            >
              <span className={multiSelection.length ? 'text-slate-900' : 'text-slate-400'}>
                {multiSelection.length ? `${multiSelection.length} topic${multiSelection.length === 1 ? '' : 's'} selected` : 'Select one or more topics'}
              </span>
              <ChevronDown className={`h-4 w-4 text-slate-400 transition ${multiDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {multiDropdownOpen && (
              <div
                role="listbox"
                aria-label="Testing topics"
                aria-multiselectable="true"
                className="absolute inset-x-0 top-full z-20 mt-1 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg"
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setMultiDropdownOpen(false);
                }}
              >
                {MULTI_SELECT_OPTIONS.map((option) => {
                  const isSelected = multiSelection.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => toggleMultiSelection(option)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50"
                    >
                      {option}
                      {isSelected && <Check className="h-4 w-4 text-blue-600" />}
                    </button>
                  );
                })}
                <button type="button" onClick={() => setMultiDropdownOpen(false)} className="mt-1 w-full border-t border-slate-100 px-3 py-2 text-left text-xs font-semibold text-blue-700 hover:bg-blue-50">
                  Done
                </button>
              </div>
            )}
          </div>
          <div className="mt-4" data-testid="selected-options" aria-live="polite">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Selected topics</p>
              {multiSelection.length > 0 && (
                <button type="button" onClick={() => setMultiSelection([])} className="text-xs font-semibold text-blue-700 hover:text-blue-800">
                  Clear all
                </button>
              )}
            </div>
            {multiSelection.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {multiSelection.map((option) => (
                  <li key={option} className="inline-flex items-center gap-1 rounded-full bg-blue-50 py-1 pl-3 pr-1 text-xs font-medium text-blue-800">
                    {option}
                    <button
                      type="button"
                      aria-label={`Remove ${option}`}
                      onClick={() => toggleMultiSelection(option)}
                      className="rounded-full p-1 hover:bg-blue-100"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">No topics selected.</p>
            )}
          </div>
        </section>
      </div>

      <section className={sectionClass} aria-labelledby="dependent-dropdown-heading">
        <SectionHeading
          title="Dependent dropdowns"
          description="Choose a country, state or province, and city. Changing a parent clears its dependent selections."
          id="dependent-dropdown-heading"
        />
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="country-dropdown" className={labelClass}>Country</label>
            <select
              id="country-dropdown"
              data-testid="country-dropdown"
              value={country}
              onChange={(event) => {
                setCountry(event.target.value);
                setState('');
                setCity('');
              }}
              className={inputClass}
            >
              <option value="">Select a country</option>
              {countries.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="state-dropdown" className={labelClass}>State / Province</label>
            <select
              id="state-dropdown"
              data-testid="state-dropdown"
              value={state}
              disabled={!country}
              onChange={(event) => {
                setState(event.target.value);
                setCity('');
              }}
              className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
            >
              <option value="">Select a state or province</option>
              {states.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="city-dropdown" className={labelClass}>City</label>
            <select
              id="city-dropdown"
              data-testid="city-dropdown"
              value={city}
              disabled={!state}
              onChange={(event) => setCity(event.target.value)}
              className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
            >
              <option value="">Select a city</option>
              {cities.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3">
          <p className="text-sm text-slate-600" aria-live="polite">
            {country && state && city
              ? <><span className="font-semibold text-slate-800">Selected location:</span> {city}, {state}, {country}</>
              : 'Choose a country to load its states or provinces.'}
          </p>
          {(country || state || city) && (
            <button type="button" onClick={resetDependentSelections} className="text-sm font-semibold text-blue-700 hover:text-blue-800">
              Reset location
            </button>
          )}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({
  title,
  description,
  id,
}: {
  title: string;
  description: string;
  id: string;
}) {
  return (
    <div>
      <h2 id={id} className="text-lg font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
    </div>
  );
}
