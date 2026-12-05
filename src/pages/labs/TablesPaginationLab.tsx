import PlaceholderPage from '@/components/PlaceholderPage';
import { Table } from 'lucide-react';

export default function TablesPaginationLab() {
  return (
    <PlaceholderPage
      icon={Table}
      title="Tables & Pagination Lab"
      description="Realistic data tables for practising sorting, filtering, pagination and row selection – the bread and butter of web automation."
      testId="tables-pagination-lab-page"
      plannedFeatures={[
        'Sortable columns with stable headers',
        'Client-side pagination with page controls',
        'Search and column filtering',
        'Row selection and bulk actions',
        'Empty states and no-results handling',
        'Large datasets for performance practice',
      ]}
    />
  );
}
