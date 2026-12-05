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
      'Product search, stock-aware cart flows, coupons, local checkout and order confirmation.',
    icon: CreditCard,
    status: 'live',
    accent: 'from-indigo-500 to-blue-400',
  },
  {
    id: 'date-time',
    path: '/date-time-lab',
    title: 'Date & Time Lab',
    description:
      'Date boundaries, range validation, time formats and combined local date-time practice.',
    icon: CalendarClock,
    status: 'live',
    accent: 'from-cyan-500 to-sky-400',
  },
  {
    id: 'search-dropdown',
    path: '/search-dropdown-lab',
    title: 'Search & Dropdown Lab',
    description:
      'Case-insensitive search, keyboard autocomplete, multi-select and dependent location dropdowns.',
    icon: Search,
    status: 'live',
    accent: 'from-teal-500 to-emerald-400',
  },
  {
    id: 'interactive-elements',
    path: '/interactive-elements-lab',
    title: 'Interactive Elements Lab',
    description:
      'Interactive buttons, selections, tabs, accordions, accessible drag-and-drop, sliders and dynamic elements.',
    icon: MousePointerClick,
    status: 'live',
    accent: 'from-blue-600 to-violet-500',
  },
  {
    id: 'api-testing',
    path: '/api-testing-lab',
    title: 'API Testing Lab',
    description:
      'A local mock API request builder with CRUD endpoints, validation, responses and request history.',
    icon: Database,
    status: 'live',
    accent: 'from-fuchsia-500 to-rose-400',
  },
];

export const DASHBOARD_ICON = LayoutDashboard;
