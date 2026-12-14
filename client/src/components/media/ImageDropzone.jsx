import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';
import { clsx } from 'clsx';

export function ImageDropzone({ onDrop, multiple = false }) {
  const drop = useCallback((files) => onDrop?.(files), [onDrop]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: drop,
    multiple,
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.webp'] },
  });

  return (
    <div
      {...getRootProps()}
      className={clsx(
        'border-2 border-dashed rounded-sm p-10 text-center cursor-pointer transition-colors',
        isDragActive ? 'border-accent bg-accent/5' : 'border-rule hover:border-ink-soft'
      )}
    >
      <input {...getInputProps()} />
      <Upload className="w-6 h-6 mx-auto text-ink-muted mb-3" strokeWidth={1.5} />
      <p className="font-serif text-lg text-ink mb-1">
        {isDragActive ? 'Release to upload' : 'Drop an image, or click to browse'}
      </p>
      <p className="text-xs text-ink-muted">PNG, JPG, or WebP · up to 10MB</p>
    </div>
  );
}