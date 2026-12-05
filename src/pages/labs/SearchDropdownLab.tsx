import PlaceholderPage from '@/components/PlaceholderPage';
import { Search } from 'lucide-react';

export default function SearchDropdownLab() {
  return (
    <PlaceholderPage
      icon={Search}
      title="Search & Dropdown Lab"
      description="Autocomplete boxes, select elements and multi-select dropdowns – perfect for practising typing, waiting and option-picking strategies."
      testId="search-dropdown-lab-page"
      plannedFeatures={[
        'Autocomplete with debounced suggestions',
        'Native select and custom dropdowns',
        'Multi-select with chips and removal',
        'Keyboard navigation scenarios',
        'Empty and loading suggestion states',
        'Grouped and disabled options',
      ]}
    />
  );
}
