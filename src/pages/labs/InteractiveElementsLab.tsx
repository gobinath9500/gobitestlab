import { useEffect, useRef, useState, type DragEvent, type KeyboardEvent } from 'react';
import {
  ChevronDown,
  GripVertical,
  RotateCcw,
  Sparkles,
} from 'lucide-react';

type DragKind = 'task' | 'note';
type DropZoneId = 'todo' | 'done' | 'reference';

interface DragItem {
  id: string;
  label: string;
  kind: DragKind;
  zone: DropZoneId;
}

interface DynamicElement {
  id: number;
  label: string;
  visible: boolean;
}

const INITIAL_DRAG_ITEMS: DragItem[] = [
  { id: 'task-login', label: 'Test login validation', kind: 'task', zone: 'todo' },
  { id: 'task-search', label: 'Verify search results', kind: 'task', zone: 'todo' },
  { id: 'task-checkout', label: 'Check checkout summary', kind: 'task', zone: 'done' },
  { id: 'note-api', label: 'API test notes', kind: 'note', zone: 'reference' },
];

const INITIAL_DYNAMIC_ELEMENTS: DynamicElement[] = [
  { id: 1, label: 'Dynamic element 1', visible: true },
  { id: 2, label: 'Dynamic element 2', visible: true },
];

const CHECKBOX_OPTIONS = ['Email updates', 'Product announcements', 'Weekly digest', 'Release notes'];
const RADIO_OPTIONS = ['Playwright', 'Cypress', 'Selenium'];
const TAB_CONTENT: Record<string, { heading: string; text: string; detail: string }> = {
  Overview: {
    heading: 'Interaction overview',
    text: 'Use this tab to practise selecting tabs and checking active-state indicators.',
    detail: 'The current panel updates whenever a different tab is selected.',
  },
  Forms: {
    heading: 'Form interaction practice',
    text: 'Combine checkboxes, radio buttons and buttons in predictable form flows.',
    detail: 'All selections are local to this page and reset with the demo controls.',
  },
  Navigation: {
    heading: 'Keyboard tab navigation',
    text: 'Move between tabs with the arrow keys, Home and End.',
    detail: 'The active tab exposes its state with aria-selected.',
  },
  Results: {
    heading: 'Interaction results',
    text: 'Review the current selection and active tab state.',
    detail: 'This panel content is intentionally different for automation assertions.',
  },
};

const ACCORDION_ITEMS = [
  { id: 'accord-1', title: 'What can I practise here?', body: 'Click controls, keyboard interactions, hover states, drag-and-drop, sliders and dynamic content are all available as local demo scenarios.' },
  { id: 'accord-2', title: 'How does the loading button work?', body: 'It simulates a short local delay, disables itself while loading, and restores its ready state when the timer completes.' },
  { id: 'accord-3', title: 'Can I open more than one section?', body: 'Yes. This accordion allows multiple sections to remain open at the same time.' },
  { id: 'accord-4', title: 'Is any data sent to a service?', body: 'No. Every interaction on this page is handled locally in your browser.' },
];

const DROP_ZONES: Array<{ id: DropZoneId; label: string; accepts: DragKind; description: string }> = [
  { id: 'todo', label: 'To do', accepts: 'task', description: 'Accepts task items' },
  { id: 'done', label: 'Done', accepts: 'task', description: 'Accepts task items' },
  { id: 'reference', label: 'Reference shelf', accepts: 'note', description: 'Accepts note items' },
];

const buttonClass =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300';
const outlineButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200';
const sectionClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6';

export default function InteractiveElementsLab() {
  const [normalClickCount, setNormalClickCount] = useState(0);
  const [doubleClickCount, setDoubleClickCount] = useState(0);
  const [changedButton, setChangedButton] = useState(false);
  const [loading, setLoading] = useState(false);
  const loadingTimer = useRef<number | null>(null);

  const [singleChecked, setSingleChecked] = useState(false);
  const [checkedOptions, setCheckedOptions] = useState<string[]>([]);
  const [radioSelection, setRadioSelection] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');
  const [openAccordions, setOpenAccordions] = useState<string[]>([]);
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [dragItems, setDragItems] = useState<DragItem[]>(INITIAL_DRAG_ITEMS);
  const [dragMessage, setDragMessage] = useState('Drag a task between To do and Done. The Reference shelf only accepts notes.');
  const [keyboardMoveItem, setKeyboardMoveItem] = useState<string | null>(null);
  const [sliderValue, setSliderValue] = useState(50);
  const [dynamicElements, setDynamicElements] = useState<DynamicElement[]>(INITIAL_DYNAMIC_ELEMENTS);
  const [nextDynamicId, setNextDynamicId] = useState(3);
  const [dynamicText, setDynamicText] = useState('Update this text as you type.');

  useEffect(() => () => {
    if (loadingTimer.current !== null) window.clearTimeout(loadingTimer.current);
  }, []);

  const checkedAll = checkedOptions.length === CHECKBOX_OPTIONS.length;
  const checkedSome = checkedOptions.length > 0 && !checkedAll;

  const startLoading = () => {
    if (loading) return;
    setLoading(true);
    loadingTimer.current = window.setTimeout(() => {
      setLoading(false);
      loadingTimer.current = null;
    }, 1200);
  };

  const toggleCheckboxOption = (option: string) => {
    setCheckedOptions((current) =>
      current.includes(option)
        ? current.filter((value) => value !== option)
        : [...current, option]
    );
  };

  const toggleSelectAll = (checked: boolean) => {
    setCheckedOptions(checked ? [...CHECKBOX_OPTIONS] : []);
  };

  const changeTabWithKeyboard = (event: KeyboardEvent<HTMLButtonElement>) => {
    const tabs = Object.keys(TAB_CONTENT);
    const currentIndex = tabs.indexOf(activeTab);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;
    event.preventDefault();
    setActiveTab(tabs[nextIndex]);
    document.getElementById(`interactive-tab-${tabs[nextIndex]}`)?.focus();
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordions((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const moveItemToZone = (itemId: string, zoneId: DropZoneId) => {
    const item = dragItems.find((candidate) => candidate.id === itemId);
    const zone = DROP_ZONES.find((candidate) => candidate.id === zoneId);
    if (!item || !zone) return;
    if (item.kind !== zone.accepts) {
      setDragMessage(`Invalid drop: ${zone.label} only accepts ${zone.accepts} items.`);
      setKeyboardMoveItem(null);
      return;
    }
    if (item.zone === zoneId) {
      setDragMessage(`${item.label} is already in ${zone.label}.`);
      setKeyboardMoveItem(null);
      return;
    }
    setDragItems((current) =>
      current.map((candidate) => candidate.id === itemId ? { ...candidate, zone: zoneId } : candidate)
    );
    setDragMessage(`Success: ${item.label} moved to ${zone.label}.`);
    setKeyboardMoveItem(null);
  };

  const handleDrop = (event: DragEvent<HTMLElement>, zoneId: DropZoneId) => {
    event.preventDefault();
    const itemId = event.dataTransfer.getData('text/plain');
    if (itemId) moveItemToZone(itemId, zoneId);
  };

  const handleZoneKeyDown = (event: KeyboardEvent<HTMLElement>, zoneId: DropZoneId) => {
    if ((event.key === 'Enter' || event.key === ' ') && keyboardMoveItem) {
      event.preventDefault();
      moveItemToZone(keyboardMoveItem, zoneId);
    }
  };

  const addDynamicElement = () => {
    setDynamicElements((current) => [
      ...current,
      { id: nextDynamicId, label: `Dynamic element ${nextDynamicId}`, visible: true },
    ]);
    setNextDynamicId((current) => current + 1);
  };

  const resetInteractions = () => {
    if (loadingTimer.current !== null) {
      window.clearTimeout(loadingTimer.current);
      loadingTimer.current = null;
    }
    setNormalClickCount(0);
    setDoubleClickCount(0);
    setChangedButton(false);
    setLoading(false);
    setSingleChecked(false);
    setCheckedOptions([]);
    setRadioSelection('');
    setActiveTab('Overview');
    setOpenAccordions([]);
    setTooltipVisible(false);
    setDragItems(INITIAL_DRAG_ITEMS);
    setDragMessage('Drag a task between To do and Done. The Reference shelf only accepts notes.');
    setKeyboardMoveItem(null);
    setSliderValue(50);
    setDynamicElements(INITIAL_DYNAMIC_ELEMENTS);
    setNextDynamicId(3);
    setDynamicText('Update this text as you type.');
  };

  const currentTab = TAB_CONTENT[activeTab];

  return (
    <div className="space-y-7" data-testid="interactive-elements-lab-page">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
            <Sparkles className="h-4 w-4" />
            QA Automation Playground
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Interactive Elements Lab</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Practise buttons, selections, tabs, accordions, hover states, drag-and-drop, sliders and dynamic elements.
          </p>
        </div>
        <button type="button" data-testid="reset-interactions" onClick={resetInteractions} className={outlineButtonClass}>
          <RotateCcw className="h-4 w-4" /> Reset interactions
        </button>
      </header>

      <section className={sectionClass} aria-labelledby="buttons-heading">
        <SectionHeading title="Buttons" description="Click, double-click and wait for a simulated local loading state." id="buttons-heading" />
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" data-testid="normal-button" onClick={() => setNormalClickCount((count) => count + 1)} className={buttonClass}>
            Normal button
          </button>
          <button type="button" data-testid="disabled-button" disabled className={buttonClass}>
            Disabled button
          </button>
          <button type="button" data-testid="double-click-button" onDoubleClick={() => setDoubleClickCount((count) => count + 1)} className={outlineButtonClass}>
            Double-click me
          </button>
          <button type="button" onClick={() => setChangedButton((value) => !value)} className={outlineButtonClass}>
            {changedButton ? 'Text changed!' : 'Click to change text'}
          </button>
          <button type="button" data-testid="loading-button" disabled={loading} onClick={startLoading} className={buttonClass}>
            {loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> Loading…</> : 'Simulate loading'}
          </button>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600" aria-live="polite">
          <p>Normal clicks: <span className="font-bold text-slate-900">{normalClickCount}</span></p>
          <p>Double-clicks: <span className="font-bold text-slate-900">{doubleClickCount}</span></p>
          {loading && <p role="status" className="font-medium text-blue-700">Loading for 1.2 seconds…</p>}
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className={sectionClass} aria-labelledby="checkboxes-heading">
          <SectionHeading title="Checkboxes & radio buttons" description="Toggle individual options, select or clear all, and choose one radio value." id="checkboxes-heading" />
          <div className="mt-5 space-y-5">
            <label className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700">
              <input type="checkbox" checked={singleChecked} onChange={(event) => setSingleChecked(event.target.checked)} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
              Enable email notifications
            </label>
            <fieldset>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <legend className="text-sm font-semibold text-slate-700">Notification preferences</legend>
                <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600">
                  <input
                    type="checkbox"
                    data-testid="select-all-checkbox"
                    checked={checkedAll}
                    ref={(element) => { if (element) element.indeterminate = checkedSome; }}
                    onChange={(event) => toggleSelectAll(event.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  Select all
                </label>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {CHECKBOX_OPTIONS.map((option) => (
                  <label key={option} className="flex items-center gap-2.5 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      data-testid="checkbox-option"
                      checked={checkedOptions.includes(option)}
                      onChange={() => toggleCheckboxOption(option)}
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    {option}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500" aria-live="polite">
                Selected: {checkedOptions.length ? checkedOptions.join(', ') : 'None'}
              </p>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-semibold text-slate-700">Preferred automation tool</legend>
              <div className="mt-2 flex flex-wrap gap-3">
                {RADIO_OPTIONS.map((option) => (
                  <label key={option} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700">
                    <input
                      type="radio"
                      name="automation-tool"
                      value={option}
                      data-testid="radio-option"
                      checked={radioSelection === option}
                      onChange={() => setRadioSelection(option)}
                      className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    {option}
                  </label>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500" aria-live="polite">
                Selected: {radioSelection || 'None'}
              </p>
            </fieldset>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="tabs-heading">
          <SectionHeading title="Tabs" description="Four distinct panels with mouse and arrow-key navigation." id="tabs-heading" />
          <div className="mt-5">
            <div role="tablist" aria-label="Interactive practice tabs" className="flex flex-wrap border-b border-slate-200">
              {Object.keys(TAB_CONTENT).map((tab) => (
                <button
                  key={tab}
                  id={`interactive-tab-${tab}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls={`interactive-panel-${tab}`}
                  tabIndex={activeTab === tab ? 0 : -1}
                  data-testid={activeTab === tab ? 'active-tab' : undefined}
                  onClick={() => setActiveTab(tab)}
                  onKeyDown={changeTabWithKeyboard}
                  className={`border-b-2 px-3 py-2.5 text-sm font-semibold transition sm:px-4 ${activeTab === tab ? 'border-blue-600 text-blue-700' : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div
              id={`interactive-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`interactive-tab-${activeTab}`}
              tabIndex={0}
              className="min-h-36 rounded-b-lg bg-slate-50 p-5 outline-none focus:ring-2 focus:ring-inset focus:ring-blue-200"
            >
              <h3 className="font-bold text-slate-900">{currentTab.heading}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{currentTab.text}</p>
              <p className="mt-3 text-xs text-slate-500">{currentTab.detail}</p>
            </div>
          </div>
        </section>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className={sectionClass} aria-labelledby="accordion-heading">
          <SectionHeading title="Accordion" description="Each section toggles independently, so multiple sections can stay open." id="accordion-heading" />
          <div className="mt-5 divide-y divide-slate-200 rounded-xl border border-slate-200">
            {ACCORDION_ITEMS.map((item) => {
              const isOpen = openAccordions.includes(item.id);
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      data-testid="accordion-header"
                      aria-expanded={isOpen}
                      aria-controls={`accordion-content-${item.id}`}
                      onClick={() => toggleAccordion(item.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      {item.title}
                      <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={`accordion-content-${item.id}`} data-testid="accordion-content" className="px-4 pb-4 text-sm leading-6 text-slate-600">
                      {item.body}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="tooltip-heading">
          <SectionHeading title="Hover & tooltip" description="Hover or focus the control to reveal its tooltip; leave or blur to hide it." id="tooltip-heading" />
          <div className="mt-5 flex min-h-40 flex-col items-center justify-center rounded-xl bg-slate-50 p-5 text-center">
            <div className="relative">
              <button
                type="button"
                data-testid="tooltip-trigger"
                aria-describedby={tooltipVisible ? 'interactive-tooltip' : undefined}
                onMouseEnter={() => setTooltipVisible(true)}
                onMouseLeave={() => setTooltipVisible(false)}
                onFocus={() => setTooltipVisible(true)}
                onBlur={() => setTooltipVisible(false)}
                className="rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                Hover or focus me
              </button>
              {tooltipVisible && (
                <div
                  id="interactive-tooltip"
                  data-testid="tooltip-content"
                  role="tooltip"
                  className="absolute bottom-full left-1/2 z-10 mb-2 w-56 -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-2 text-xs leading-5 text-white shadow-lg"
                >
                  Tooltips appear on both hover and keyboard focus.
                </div>
              )}
            </div>
            <p className="mt-4 text-xs text-slate-500" aria-live="polite">
              {tooltipVisible ? 'Tooltip is visible.' : 'Tooltip is hidden.'}
            </p>
          </div>
        </section>
      </div>

      <section className={sectionClass} aria-labelledby="drag-drop-heading">
        <SectionHeading title="Drag and drop" description="Move tasks between task zones and notes to the reference shelf. Invalid item types are rejected." id="drag-drop-heading" />
        <p className="mt-3 text-xs leading-5 text-slate-500">Keyboard: focus an item and press Space to pick it up, then focus a zone and press Enter or Space to drop it.</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {DROP_ZONES.map((zone) => (
            <section
              key={zone.id}
              data-testid="drop-zone"
              aria-label={`${zone.label} drop zone`}
              tabIndex={0}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => handleDrop(event, zone.id)}
              onKeyDown={(event) => handleZoneKeyDown(event, zone.id)}
              className={`min-h-48 rounded-xl border-2 border-dashed p-3 outline-none transition focus:ring-2 focus:ring-blue-300 ${keyboardMoveItem ? 'border-blue-300 bg-blue-50/50' : 'border-slate-200 bg-slate-50'}`}
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">{zone.label}</h3>
                  <p className="mt-0.5 text-[11px] text-slate-500">{zone.description}</p>
                </div>
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                  {dragItems.filter((item) => item.zone === zone.id).length}
                </span>
              </div>
              <div className="space-y-2">
                {dragItems.filter((item) => item.zone === zone.id).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    draggable
                    data-testid="draggable-item"
                    aria-pressed={keyboardMoveItem === item.id}
                    onClick={() => setKeyboardMoveItem((current) => current === item.id ? null : item.id)}
                    onDragStart={(event) => {
                      event.dataTransfer.setData('text/plain', item.id);
                      event.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragEnd={() => setKeyboardMoveItem(null)}
                    className={`flex w-full items-center gap-2 rounded-lg border bg-white px-3 py-2.5 text-left text-sm shadow-sm transition hover:border-blue-300 ${keyboardMoveItem === item.id ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'}`}
                  >
                    <GripVertical className="h-4 w-4 shrink-0 text-slate-400" />
                    <span className="flex-1">{item.label}</span>
                    {keyboardMoveItem === item.id && <span className="text-[10px] font-semibold text-blue-700">Selected</span>}
                  </button>
                ))}
                {dragItems.every((item) => item.zone !== zone.id) && (
                  <p className="rounded-lg px-2 py-5 text-center text-xs text-slate-400">Drop {zone.accepts} items here</p>
                )}
              </div>
            </section>
          ))}
        </div>
        <p className={`mt-3 rounded-lg px-3 py-2 text-sm ${dragMessage.startsWith('Invalid') ? 'bg-red-50 text-red-700' : dragMessage.startsWith('Success') ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-600'}`} role="status" aria-live="polite">
          {dragMessage}
        </p>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className={sectionClass} aria-labelledby="slider-heading">
          <SectionHeading title="Range slider" description="Adjust the value from the minimum of 0 to the maximum of 100." id="slider-heading" />
          <div className="mt-6">
            <label htmlFor="range-slider" className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-700">
              <span>Demo value</span>
              <span data-testid="slider-value" className="rounded-md bg-blue-50 px-2.5 py-1 font-bold text-blue-700">{sliderValue}</span>
            </label>
            <input
              id="range-slider"
              type="range"
              data-testid="range-slider"
              min="0"
              max="100"
              step="1"
              value={sliderValue}
              onChange={(event) => setSliderValue(Number(event.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-blue-600"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-500"><span>0 · Minimum</span><span>100 · Maximum</span></div>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="dynamic-heading">
          <SectionHeading title="Dynamic elements" description="Add, remove, hide, show and update local demo content." id="dynamic-heading" />
          <div className="mt-5">
            <label htmlFor="dynamic-text-input" className="mb-1.5 block text-sm font-semibold text-slate-700">Live text editor</label>
            <input
              id="dynamic-text-input"
              value={dynamicText}
              onChange={(event) => setDynamicText(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <p className="mt-2 rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-900" aria-live="polite">
              Updated text: <span className="font-semibold">{dynamicText || 'Text is empty.'}</span>
            </p>
            <button type="button" data-testid="add-element-button" onClick={addDynamicElement} className={`${buttonClass} mt-4`}>
              Add element
            </button>
            <ul className="mt-3 space-y-2">
              {dynamicElements.map((element) => (
                <li key={element.id} data-testid="dynamic-element" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2.5">
                {element.visible
                  ? <span className="text-sm text-slate-800">{element.label}</span>
                  : <span className="text-sm text-slate-400" role="status">Element hidden</span>}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setDynamicElements((current) => current.map((item) => item.id === element.id ? { ...item, visible: !item.visible } : item))}
                      className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50"
                    >
                      {element.visible ? 'Hide' : 'Show'}
                    </button>
                    <button
                      type="button"
                      data-testid="remove-element-button"
                      aria-label={`Remove ${element.label}`}
                      onClick={() => setDynamicElements((current) => current.filter((item) => item.id !== element.id))}
                      className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            {dynamicElements.length === 0 && <p className="mt-3 rounded-lg bg-slate-50 px-3 py-4 text-center text-sm text-slate-500" role="status">No dynamic elements. Add one to continue.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

function SectionHeading({ title, description, id }: { title: string; description: string; id: string }) {
  return (
    <div>
      <h2 id={id} className="text-lg font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm leading-5 text-slate-500">{description}</p>
    </div>
  );
}
