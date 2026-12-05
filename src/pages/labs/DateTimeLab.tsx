import PlaceholderPage from '@/components/PlaceholderPage';
import { CalendarClock } from 'lucide-react';

export default function DateTimeLab() {
  return (
    <PlaceholderPage
      icon={CalendarClock}
      title="Date & Time Lab"
      description="Date pickers, time inputs, ranges and timezones – the flaky-click generators of UI automation, gathered in one place for deliberate practice."
      testId="date-time-lab-page"
      plannedFeatures={[
        'Calendar date picker interactions',
        'Date range selection with validation',
        'Time and datetime-local inputs',
        'Countdown and stopwatch displays',
        'Timezone conversion scenarios',
        'Disabled dates and min/max rules',
      ]}
    />
  );
}
