import { useRef, useState } from 'react';
import { PhotoIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function ProductImageUpload({ value, onChange, currentImageUrl, error }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(currentImageUrl || null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange(file);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      {preview ? (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="Product preview"
            className="h-40 w-40 object-cover rounded-lg border border-gray-200"
            onError={(e) => { e.target.src = ''; setPreview(null); }}
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600"
          >
            <XMarkIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-2 text-sm text-primary-600 hover:underline block"
          >
            Change image
          </button>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className={`flex flex-col items-center justify-center h-40 w-full rounded-lg border-2 border-dashed cursor-pointer transition-colors ${
            error ? 'border-red-400 bg-red-50' : 'border-gray-300 hover:border-primary-400 hover:bg-primary-50'
          }`}
        >
          <PhotoIcon className="h-10 w-10 text-gray-400 mb-2" />
          <p className="text-sm text-gray-500">Click or drag to upload image</p>
          <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
        </div>
      )}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
