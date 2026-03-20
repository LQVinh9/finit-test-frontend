import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpTrayIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowLeftIcon,
} from '@heroicons/react/24/outline';
import { useImportProducts } from '../../hooks/useProducts';
import Topbar from '../../components/layout/Topbar';
import LoadingSpinner from '../../components/shared/LoadingSpinner';

const SAMPLE_CSV = `Name,Description,Price,DiscountPrice,Stock,SKU,CategoryId,IsActive
Product Alpha,Sample description,99.99,79.99,100,SKU-001,1,true
Product Beta,Another product,49.99,,50,SKU-002,1,true`;

const STEPS = ['Upload', 'Preview', 'Result'];

export default function ProductImportPage() {
  const [step, setStep] = useState(0);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const inputRef = useRef(null);
  const importMutation = useImportProducts();

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);

    const reader = new FileReader();
    reader.onload = (e) => {
      const lines = e.target.result.split('\n').filter(Boolean);
      const headers = lines[0].split(',').map((h) => h.trim());
      const rows = lines.slice(1, 6).map((line) =>
        line.split(',').reduce((acc, val, idx) => {
          acc[headers[idx]] = val.trim();
          return acc;
        }, {})
      );
      setPreview({ headers, rows });
      setStep(1);
    };
    reader.readAsText(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f?.name.endsWith('.csv')) handleFileSelect(f);
  };

  const handleImport = () => {
    importMutation.mutate(file, {
      onSuccess: () => setStep(2),
      onError: () => setStep(2),
    });
  };

  const handleDownloadSample = () => {
    const blob = new Blob([SAMPLE_CSV], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'product-import-sample.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const result = importMutation.data;

  return (
    <div>
      <Topbar title="Import Products (CSV)" />
      <div className="p-6 max-w-3xl">
        {/* Step indicator */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, idx) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center justify-center h-8 w-8 rounded-full text-sm font-semibold ${
                idx < step ? 'bg-primary-600 text-white' :
                idx === step ? 'bg-primary-100 text-primary-700 ring-2 ring-primary-600' :
                'bg-gray-100 text-gray-400'
              }`}>
                {idx < step ? <CheckCircleIcon className="h-5 w-5" /> : idx + 1}
              </div>
              <span className={`ml-2 text-sm font-medium ${idx === step ? 'text-primary-700' : 'text-gray-500'}`}>
                {s}
              </span>
              {idx < STEPS.length - 1 && <div className="flex-1 h-px bg-gray-200 mx-4 w-16" />}
            </div>
          ))}
        </div>

        {/* Step 0: Upload */}
        {step === 0 && (
          <div className="card p-6 space-y-4">
            <div>
              <h2 className="font-semibold text-gray-900">Upload CSV File</h2>
              <p className="text-sm text-gray-500 mt-1">
                Upload a CSV file to bulk import products. The file will be processed asynchronously.
              </p>
            </div>

            <div
              onClick={() => inputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-center h-48 rounded-xl border-2 border-dashed border-gray-300 cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-colors"
            >
              <ArrowUpTrayIcon className="h-10 w-10 text-gray-400 mb-3" />
              <p className="text-sm font-medium text-gray-700">Click or drag & drop your CSV file</p>
              <p className="text-xs text-gray-400 mt-1">Only .csv files are accepted</p>
              <input
                ref={inputRef}
                type="file"
                accept=".csv"
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files[0])}
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button onClick={handleDownloadSample} className="btn-secondary text-sm">
                <DocumentTextIcon className="h-4 w-4" /> Download Sample CSV
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 text-xs font-mono text-gray-600 overflow-x-auto">
              <p className="text-xs font-sans text-gray-500 font-medium mb-2">Expected format:</p>
              {SAMPLE_CSV.split('\n').map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Preview */}
        {step === 1 && (
          <div className="card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900">Preview</h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  Showing first 5 rows of <strong>{file?.name}</strong>
                </p>
              </div>
              <button onClick={() => setStep(0)} className="btn-secondary text-sm">
                Change file
              </button>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-xs">
                <thead className="bg-gray-50">
                  <tr>
                    {preview.headers?.map((h) => (
                      <th key={h} className="px-3 py-2 text-left font-semibold text-gray-500 uppercase">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {preview.rows?.map((row, idx) => (
                    <tr key={idx}>
                      {preview.headers?.map((h) => (
                        <td key={h} className="px-3 py-2 text-gray-700">{row[h] || '—'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleImport}
                disabled={importMutation.isLoading}
                className="btn-primary"
              >
                {importMutation.isLoading ? (
                  <>
                    <LoadingSpinner size="sm" /> Processing...
                  </>
                ) : (
                  <>
                    <ArrowUpTrayIcon className="h-4 w-4" /> Import Now
                  </>
                )}
              </button>
              <button onClick={() => setStep(0)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        )}

        {/* Step 2: Result */}
        {step === 2 && (
          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-3">
              {importMutation.isError ? (
                <XCircleIcon className="h-8 w-8 text-red-500" />
              ) : (
                <CheckCircleIcon className="h-8 w-8 text-emerald-500" />
              )}
              <div>
                <h2 className="font-semibold text-gray-900">
                  {importMutation.isError ? 'Import Failed' : 'Import Submitted'}
                </h2>
                <p className="text-sm text-gray-500">
                  {importMutation.isError
                    ? importMutation.error?.message
                    : 'Your file has been queued for processing. Products will appear in the catalog shortly.'}
                </p>
              </div>
            </div>

            {result && (
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Total Rows', value: result.totalRows ?? '—', color: 'text-gray-900' },
                  { label: 'Succeeded', value: result.successCount ?? '—', color: 'text-emerald-600' },
                  { label: 'Failed', value: result.failedCount ?? '—', color: 'text-red-600' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className={`text-xl font-bold ${color}`}>{value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            )}

            {result?.errors?.length > 0 && (
              <div className="bg-red-50 rounded-lg p-3">
                <p className="text-sm font-medium text-red-800 mb-2">Errors:</p>
                <ul className="space-y-1">
                  {result.errors.map((err, idx) => (
                    <li key={idx} className="text-xs text-red-700">{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <Link to="/products" className="btn-primary">View Products</Link>
              <button onClick={() => { setStep(0); setFile(null); importMutation.reset(); }} className="btn-secondary">
                Import Another
              </button>
            </div>
          </div>
        )}

        <div className="mt-4">
          <Link to="/products" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600">
            <ArrowLeftIcon className="h-4 w-4" /> Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}
