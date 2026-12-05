import PlaceholderPage from '@/components/PlaceholderPage';
import { CreditCard } from 'lucide-react';

export default function EcommerceLab() {
  return (
    <PlaceholderPage
      icon={CreditCard}
      title="E-commerce Lab"
      description="A mock storefront covering the flows automation engineers meet most often: browsing products, managing a cart and completing a checkout."
      testId="ecommerce-lab-page"
      plannedFeatures={[
        'Product listing with categories and search',
        'Add to cart and quantity updates',
        'Cart totals and discount code handling',
        'Multi-step checkout flow',
        'Order confirmation with summary',
        'Out-of-stock and error states',
      ]}
    />
  );
}
