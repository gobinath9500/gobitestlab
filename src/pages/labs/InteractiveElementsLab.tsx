import PlaceholderPage from '@/components/PlaceholderPage';
import { MousePointerClick } from 'lucide-react';

export default function InteractiveElementsLab() {
  return (
    <PlaceholderPage
      icon={MousePointerClick}
      title="Interactive Elements Lab"
      description="Sliders, toggles, accordions, tabs and drag handles – the widgets that break naive automation scripts, collected for targeted practice."
      testId="interactive-elements-lab-page"
      plannedFeatures={[
        'Range sliders with live value display',
        'Toggle switches and checkboxes',
        'Accordions and tab panels',
        'Drag-and-drop reordering',
        'Tooltips and hover states',
        'Infinite scroll and load-more buttons',
      ]}
    />
  );
}
