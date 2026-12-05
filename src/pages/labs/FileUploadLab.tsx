import { useCallback, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Modal from '@/components/Modal';
import { useToasts, ToastContainer, type ToastKind } from '@/components/Toast';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  File,
  FileText,
  Image,
  Loader2,
  Paperclip,
  Trash2,
  Upload,
} from 'lucide-react';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = [
  'application/pdf',
  'image/png',
  'image/jpeg',
  'text/plain',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.png', '.jpg', '.jpeg', '.txt', '.doc', '.docx'];

interface SelectedFile {
  id: string;
  file: File;
  valid: boolean;
  error?: string;
}

interface ValidationResult {
  valid: boolean;
  error?: string;
}

function validateFile(file: File): ValidationResult {
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: `File size ${(file.size / 1024 / 1024).toFixed(1)} MB exceeds 5 MB limit.` };
  }
  const ext = '.' + file.name.split('.').pop()?.toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) {
    return { valid: false, error: `File type ${ext.toUpperCase()} is not allowed. Allowed: PDF, PNG, JPG, TXT, DOC, DOCX.` };
  }
  if (!ALLOWED_TYPES.includes(file.type) && file.type !== '') {
    return { valid: false, error: `MIME type ${file.type} is not allowed.` };
  }
  return { valid: true };
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function getFileIcon(file: File): ReactNode {
  if (file.type.startsWith('image/')) return <Image className="h-5 w-5 text-blue-500" />;
  if (file.type === 'application/pdf') return <FileText className="h-5 w-5 text-red-500" />;
  if (file.type === 'text/plain') return <FileText className="h-5 w-5 text-green-500" />;
  if (file.type.includes('word') || file.type.includes('document')) return <FileText className="h-5 w-5 text-blue-600" />;
  return <File className="h-5 w-5 text-slate-500" />;
}

export default function FileUploadLab() {
  const { toasts, show, dismiss } = useToasts();

  const [singleFile, setSingleFile] = useState<SelectedFile | null>(null);
  const [singleInputKey, setSingleInputKey] = useState(0);
  const [multiFiles, setMultiFiles] = useState<SelectedFile[]>([]);
  const [multiInputKey, setMultiInputKey] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [uploadMessage, setUploadMessage] = useState('');
  const [lastUploadedFiles, setLastUploadedFiles] = useState<SelectedFile[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const multiFileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const fireToast = useCallback((kind: ToastKind, message: string) => show(kind, message), [show]);

  const handleSingleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const validation = validateFile(file);
    const selectedFile: SelectedFile = {
      id: crypto.randomUUID(),
      file,
      valid: validation.valid,
      error: validation.error,
    };
    setSingleFile(selectedFile);
    if (validation.valid) fireToast('success', `File "${file.name}" selected successfully.`);
    else fireToast('error', validation.error ?? 'Invalid file.');
    setSingleInputKey((k) => k + 1);
  };

  const handleMultiFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const newFiles: SelectedFile[] = files.map((file) => {
      const validation = validateFile(file);
      return {
        id: crypto.randomUUID(),
        file,
        valid: validation.valid,
        error: validation.error,
      };
    });
    setMultiFiles((prev) => [...prev, ...newFiles]);
    const validCount = newFiles.filter((f) => f.valid).length;
    const invalidCount = newFiles.length - validCount;
    if (validCount) fireToast('success', `${validCount} file(s) added successfully.`);
    if (invalidCount) fireToast('error', `${invalidCount} file(s) rejected.`);
    setMultiInputKey((k) => k + 1);
  };

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragCounter((c) => c + 1);
      setDragActive(true);
    } else if (e.type === 'dragleave' || e.type === 'drop') {
      setDragCounter((c) => c - 1);
      if (dragCounter <= 1) setDragActive(false);
    }
  }, [dragCounter]);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(0);
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length === 0) return;
    const newFiles: SelectedFile[] = files.map((file) => {
      const validation = validateFile(file);
      return {
        id: crypto.randomUUID(),
        file,
        valid: validation.valid,
        error: validation.error,
      };
    });
    setMultiFiles((prev) => [...prev, ...newFiles]);
    const validCount = newFiles.filter((f) => f.valid).length;
    const invalidCount = newFiles.length - validCount;
    if (validCount) fireToast('success', `${validCount} file(s) added via drag & drop.`);
    if (invalidCount) fireToast('error', `${invalidCount} file(s) rejected.`);
  }, [fireToast]);

  const removeSingleFile = () => {
    setSingleFile(null);
    setSingleInputKey((k) => k + 1);
    fireToast('info', 'File removed.');
  };

  const removeMultiFile = (id: string) => {
    setMultiFiles((prev) => prev.filter((f) => f.id !== id));
    fireToast('info', 'File removed.');
  };

  const clearAllFiles = () => {
    setMultiFiles([]);
    setMultiInputKey((k) => k + 1);
    fireToast('info', 'All files cleared.');
  };

  const simulateUpload = useCallback((files: SelectedFile[]) => {
    const validFiles = files.filter((f) => f.valid);
    if (validFiles.length === 0) {
      fireToast('error', 'No valid files to upload.');
      return;
    }
    setLastUploadedFiles(validFiles);
    setUploadProgress(0);
    setUploadStatus('idle');
    setUploadMessage('Starting upload...');
    setShowUploadModal(true);

    let progress = 0;
    const interval = window.setInterval(() => {
      progress += Math.random() * 15 + 5;
      if (progress >= 100) {
        progress = 100;
        window.clearInterval(interval);
        setUploadProgress(100);
        setUploadStatus('success');
        setUploadMessage(`${validFiles.length} file(s) uploaded successfully.`);
        fireToast('success', `${validFiles.length} file(s) uploaded successfully.`);
      } else {
        setUploadProgress(progress);
      }
    }, 300);
  }, [fireToast]);

  const handleSingleUpload = () => {
    if (singleFile) simulateUpload([singleFile]);
  };

  const handleMultiUpload = () => {
    if (multiFiles.length > 0) simulateUpload(multiFiles);
  };

  const closeUploadModal = () => {
    setShowUploadModal(false);
    setUploadProgress(0);
    setUploadStatus('idle');
    setUploadMessage('');
  };

  return (
    <div className="w-full" data-testid="file-upload-lab-page">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-500">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-blue-600">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </nav>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-gradient-to-r from-rose-50 via-pink-50 to-white px-6 py-8 sm:px-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-pink-400 shadow-sm">
              <Upload className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                File Upload Lab
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Practise single and multiple file uploads with drag-and-drop, file type and size
                validation, and simulated upload progress. All operations run locally in your
                browser – no data is sent to any server.
              </p>
            </div>
          </div>
        </div>

        <div className="px-6 py-8 sm:px-10 space-y-10">
          {/* Single File Upload */}
          <section data-testid="section-single-upload" aria-labelledby="heading-single-upload">
            <h2 id="heading-single-upload" className="text-lg font-semibold text-slate-900">Single file upload</h2>
            <p className="mt-1 text-sm text-slate-500">Select one file. Shows name, size, type and validation status.</p>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-6">
              <input
                type="file"
                id="single-file-input"
                data-testid="single-file-input"
                ref={fileInputRef}
                key={singleInputKey}
                onChange={handleSingleFileSelect}
                accept=".pdf,.png,.jpg,.jpeg,.txt,.doc,.docx"
                className="sr-only"
              />
              <label
                htmlFor="single-file-input"
                className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-slate-300 bg-white px-6 py-10 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
              >
                <Upload className="h-10 w-10 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Click to select a file</p>
                  <p className="mt-1 text-xs text-slate-500">PDF, PNG, JPG, TXT, DOC, DOCX &bull; Max 5 MB</p>
                </div>
              </label>

              {singleFile && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4" data-testid="selected-file-single">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                      {getFileIcon(singleFile.file)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{singleFile.file.name}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {formatSize(singleFile.file.size)} &bull; {singleFile.file.type || 'Unknown type'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {singleFile.valid ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          Valid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3 w-3" />
                          Invalid
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={removeSingleFile}
                        data-testid="remove-file-button"
                        className="rounded-md p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        aria-label="Remove file"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {singleFile.error && (
                    <p className="mt-2 text-xs text-red-600" role="alert">{singleFile.error}</p>
                  )}
                </div>
              )}

              {singleFile?.valid && (
                <button
                  type="button"
                  onClick={handleSingleUpload}
                  data-testid="upload-button-single"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-rose-500 to-pink-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                >
                  <Upload className="h-4 w-4" />
                  Upload
                </button>
              )}
            </div>
          </section>

          {/* Multiple File Upload */}
          <section data-testid="section-multi-upload" aria-labelledby="heading-multi-upload">
            <h2 id="heading-multi-upload" className="text-lg font-semibold text-slate-900">Multiple file upload</h2>
            <p className="mt-1 text-sm text-slate-500">Select multiple files. Each file is validated individually.</p>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-6">
              <input
                type="file"
                id="multiple-file-input"
                data-testid="multiple-file-input"
                ref={multiFileInputRef}
                key={multiInputKey}
                onChange={handleMultiFileSelect}
                multiple
                accept=".pdf,.png,.jpg,.jpeg,.txt,.doc,.docx"
                className="sr-only"
              />
              <label
                htmlFor="multiple-file-input"
                className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-slate-300 bg-white px-6 py-10 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
              >
                <Upload className="h-10 w-10 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Click to select multiple files</p>
                  <p className="mt-1 text-xs text-slate-500">Hold Ctrl/Cmd to select multiple &bull; Max 5 MB each</p>
                </div>
              </label>

              {multiFiles.length > 0 && (
                <div className="mt-4" data-testid="selected-file-list">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-medium text-slate-900">
                      {multiFiles.length} file(s) selected
                    </p>
                    <button
                      type="button"
                      onClick={clearAllFiles}
                      data-testid="clear-all-button"
                      className="text-sm font-medium text-red-600 hover:underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <ul className="space-y-2" role="list">
                    {multiFiles.map((item) => (
                      <li key={item.id} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                          {getFileIcon(item.file)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">{item.file.name}</p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {formatSize(item.file.size)} &bull; {item.file.type || 'Unknown type'}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {item.valid ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                              <CheckCircle2 className="h-2.5 w-2.5" />
                              Valid
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
                              <AlertCircle className="h-2.5 w-2.5" />
                              Invalid
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => removeMultiFile(item.id)}
                            data-testid={`remove-file-${item.id}`}
                            className="rounded-md p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                            aria-label={`Remove ${item.file.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {multiFiles.some((f) => f.valid) && (
                <button
                  type="button"
                  onClick={handleMultiUpload}
                  data-testid="upload-button-multi"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-rose-500 to-pink-400 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                >
                  <Upload className="h-4 w-4" />
                  Upload All Valid Files
                </button>
              )}
            </div>
          </section>

          {/* Drag & Drop */}
          <section data-testid="section-drag-drop" aria-labelledby="heading-drag-drop">
            <h2 id="heading-drag-drop" className="text-lg font-semibold text-slate-900">Drag and drop upload</h2>
            <p className="mt-1 text-sm text-slate-500">Drag files onto the zone below. Same validation rules apply.</p>

            <div className="mt-4">
              <div
                ref={dropZoneRef}
                data-testid="file-drop-zone"
                onDragEnter={(e) => handleDrag(e)}
                onDragOver={(e) => handleDrag(e)}
                onDragLeave={(e) => handleDrag(e)}
                onDrop={handleDrop}
                className={`relative rounded-2xl border-2 p-10 text-center transition-all ${
                  dragActive
                    ? 'border-rose-400 bg-rose-50 shadow-lg shadow-rose-100'
                    : 'border-2 border-dashed border-slate-300 bg-slate-50 hover:border-rose-400'
                }`}
                role="button"
                tabIndex={0}
                aria-label="Drag and drop file upload zone"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    multiFileInputRef.current?.click();
                  }
                }}
              >
                <input
                  type="file"
                  id="drag-drop-file-input"
                  ref={multiFileInputRef}
                  key={multiInputKey}
                  onChange={handleMultiFileSelect}
                  multiple
                  accept=".pdf,.png,.jpg,.jpeg,.txt,.doc,.docx"
                  className="sr-only"
                />
                <Upload className="mx-auto h-12 w-12 text-slate-400" />
                <p className="mt-3 text-sm font-medium text-slate-900">
                  {dragActive ? 'Drop files here…' : 'Drag and drop files here'}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Or click to select files
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  PDF, PNG, JPG, TXT, DOC, DOCX &bull; Max 5 MB each
                </p>
              </div>
            </div>
          </section>

          {/* Validation Scenarios Reference */}
          <section data-testid="section-scenarios" aria-labelledby="heading-scenarios">
            <h2 id="heading-scenarios" className="text-lg font-semibold text-slate-900">Validation scenarios</h2>
            <p className="mt-1 text-sm text-slate-500">Ready-made cases for manual runs or automation scripts.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { kind: 'Positive', tone: 'text-emerald-700 border-emerald-200 bg-emerald-50', items: [
                  'Select a valid PDF under 5 MB and upload.',
                  'Select a valid PNG/JPG image and upload.',
                  'Select multiple valid files and upload all.',
                  'Drag and drop a valid file onto the zone.',
                ]},
                { kind: 'Negative', tone: 'text-red-700 border-red-200 bg-red-50', items: [
                  'Select an EXE or ZIP file (rejected).',
                  'Select a file larger than 5 MB (rejected).',
                  'Attempt upload with no files selected (error).',
                  'Upload a file with invalid MIME type.',
                ]},
                { kind: 'Boundary', tone: 'text-amber-700 border-amber-200 bg-amber-50', items: [
                  'File exactly 5 MB (accepted).',
                  'File 5.01 MB (rejected).',
                  'File with uppercase extension .PDF (accepted).',
                  'Duplicate file selection (both listed).',
                ]},
              ].map((group) => (
                <div key={group.kind} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <span className={`inline-block rounded-full border px-2.5 py-1 text-[11px] font-semibold ${group.tone}`}>
                    {group.kind}
                  </span>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Upload Progress Modal */}
      <Modal
        open={showUploadModal}
        onClose={closeUploadModal}
        title="Upload Progress"
        description={uploadStatus === 'idle' ? 'Simulating upload...' : ''}
        testId="upload-progress-modal"
      >
        <div className="space-y-4" data-testid="upload-progress-container">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-slate-900">Progress</span>
              <span className="text-slate-500">{Math.round(uploadProgress)}%</span>
            </div>
            <div
              data-testid="upload-progress"
              className="h-2 rounded-full bg-slate-200 overflow-hidden"
              role="progressbar"
              aria-valuenow={uploadProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Upload progress"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  uploadStatus === 'success' ? 'bg-emerald-500' : uploadStatus === 'error' ? 'bg-red-500' : 'bg-rose-500'
                }`}
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-600">
            {uploadStatus === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
            {uploadStatus === 'error' && <AlertCircle className="h-4 w-4 text-red-500" />}
            {uploadStatus === 'idle' && <Loader2 className="h-4 w-4 animate-spin text-rose-500" />}
            <span className="font-medium text-slate-900">{uploadMessage}</span>
          </div>
          {lastUploadedFiles.length > 0 && (
            <div className="space-y-2 text-xs">
              <p className="font-medium text-slate-700">Uploaded files:</p>
              <ul className="space-y-1">
                {lastUploadedFiles.map((item) => (
                  <li key={item.id} className="flex items-center gap-2 text-slate-600">
                    <Paperclip className="h-3.5 w-3.5 text-slate-400" />
                    {item.file.name} ({formatSize(item.file.size)})
                  </li>
                ))}
              </ul>
            </div>
          )}
          <footer className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={closeUploadModal}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Close
            </button>
          </footer>
        </div>
      </Modal>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
