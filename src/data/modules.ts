import {
  CalendarClock,
  CreditCard,
  Database,
  FileText,
  FolderCheck,
  LayoutDashboard,
  MousePointerClick,
  Search,
  ShieldCheck,
  Table,
  Upload,
  type LucideIcon,
} from 'lucide-react';

export interface LabModule {
  id: string;
  path: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: 'live' | 'coming-soon';
  accent: string;
}

export const LAB_MODULES: LabModule[] = [
  {
    id: 'form-validation',
    path: '/form-validation-lab',
    title: 'Form Validation Lab',
    description:
      'A complete registration-style form: required fields, length limits, format rules, password matching, radios, checkboxes, dropdown, date picker and consent.',
    icon: FileText,
    status: 'live',
    accent: 'from-blue-500 to-sky-400',
  },
  {
    id: 'authentication',
    path: '/authentication-lab',
    title: 'Authentication Lab',
    description:
      'A complete login flow with validation, show/hide password, remember me, registration, forgot password and logout.',
    icon: ShieldCheck,
    status: 'live',
    accent: 'from-violet-500 to-fuchsia-400',
  },
  {
    id: 'popup-modal',
    path: '/popup-modal-lab',
    title: 'Popup & Modal Lab',
    description:
      'Native alerts, confirms and prompts plus custom modals, confirmation dialogs, a login modal and toast notifications.',
    icon: FolderCheck,
    status: 'live',
    accent: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'tables-pagination',
    path: '/tables-pagination-lab',
    title: 'Tables & Pagination Lab',
    description:
      'Sortable data tables, pagination, filtering and row selection scenarios for table automation practice.',
    icon: Table,
    status: 'coming-soon',
    accent: 'from-amber-500 to-orange-400',
  },
  {
    id: 'file-upload',
    path: '/file-upload-lab',
    title: 'File Upload Lab',
    description:
      'Single and multiple file uploads, drag and drop, image previews and file-type validation exercises.',
    icon: Upload,
    status: 'coming-soon',
    accent: 'from-rose-500 to-pink-400',
  },
  {
    id: 'ecommerce',
    path: '/ecommerce-lab',
    title: 'E-commerce Lab',
    description:
      'Product listing, cart, checkout and order-flow scenarios that mirror real online stores.',
    icon: CreditCard,
    status: 'coming-soon',
    accent: 'from-indigo-500 to-blue-400',
  },
  {
    id: 'date-time',
    path: '/date-time-lab',
    title: 'Date & Time Lab',
    description:
      'Date pickers, time inputs, range selection and timezone handling practice for tricky automation flows.',
    icon: CalendarClock,
    status: 'coming-soon',
    accent: 'from-cyan-500 to-sky-400',
  },
  {
    id: 'search-dropdown',
    path: '/search-dropdown-lab',
    title: 'Search & Dropdown Lab',
    description:
      'Autocomplete search boxes, single and multi-select dropdowns and typeahead interaction scenarios.',
    icon: Search,
    status: 'coming-soon',
    accent: 'from-teal-500 to-emerald-400',
  },
  {
    id: 'interactive-elements',
    path: '/interactive-elements-lab',
    title: 'Interactive Elements Lab',
    description:
      'Sliders, toggles, accordions, tabs, drag handles and other tricky interactive widgets to automate.',
    icon: MousePointerClick,
    status: 'coming-soon',
    accent: 'from-blue-600 to-violet-500',
  },
  {
    id: 'api-testing',
    path: '/api-testing-lab',
    title: 'API Testing Lab',
    description:
      'UI helpers to practise API-driven flows, response states, loading, empty and error handling scenarios.',
    icon: Database,
    status: 'coming-soon',
    accent: 'from-fuchsia-500 to-rose-400',
  },
];

export const DASHBOARD_ICON = LayoutDashboard;
