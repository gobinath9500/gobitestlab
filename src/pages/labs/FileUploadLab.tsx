import PlaceholderPage from '@/components/PlaceholderPage';
import { Upload } from 'lucide-react';

export default function FileUploadLab() {
  return (
    <PlaceholderPage
      icon={Upload}
      title="File Upload Lab"
      description="Everything you need to practise upload automation: single and multi-file inputs, drag-and-drop zones, previews and validation rules."
      testId="file-upload-lab-page"
      plannedFeatures={[
        'Single and multiple file upload inputs',
        'Drag-and-drop upload zone',
        'Image preview after selection',
        'File type and size validation errors',
        'Upload progress simulation',
        'Removing files before submit',
      ]}
    />
  );
}
