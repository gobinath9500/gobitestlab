import PlaceholderPage from '@/components/PlaceholderPage';
import { Database } from 'lucide-react';

export default function ApiTestingLab() {
  return (
    <PlaceholderPage
      icon={Database}
      title="API Testing Lab"
      description="UI scenarios built around API-driven behaviour: loading states, empty responses, error handling and mocking practice for Playwright, Cypress and Selenium."
      testId="api-testing-lab-page"
      plannedFeatures={[
        'Loading, empty and error state displays',
        'Simulated delayed responses',
        'Retry and pagination request flows',
        'Mocking practice targets for network interception',
        'Response-driven rendering verification',
        'Form submissions with server-side errors',
      ]}
    />
  );
}
