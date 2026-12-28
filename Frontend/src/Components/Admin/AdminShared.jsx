import React, { useState } from 'react';
import { resolveAssetUrl, uploadAdminImage } from '../../api/client.js';

export const StatusAlert = ({ message, type = 'success', onClose }) => {
  if (!message) return null;
  const styles =
    type === 'error'
      ? 'border-red-200 bg-red-50 text-red-800'
      : 'border-emerald-200 bg-emerald-50 text-emerald-800';
  return (
    <div className={`mb-5 flex items-center justify-between border px-4 py-3 text-sm ${styles}`}>
      <span>{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} className="ml-4 opacity-75 hover:opacity-100">
          <i className="bi bi-x-lg" />
        </button>
      )}
    </div>
  );
};

export const ImageUploader = ({ label = 'Image', value, onChange }) => {
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErr('');
    setUploading(true);
    try {
      const url = await uploadAdminImage(file);
      onChange(url);
    } catch (error) {
      setErr(error.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wide text-[#78716C]">
        {label}
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or https://..."
          className="h-10 min-w-[200px] flex-1 border border-[#D6CFC4] bg-[#FAF6F0] px-3 text-sm text-[#1C1917] outline-none focus:border-[#1C1917]"
        />
        <label className="inline-flex h-10 cursor-pointer items-center gap-2 border border-[#D6CFC4] bg-[#EFECE6] px-3.5 text-xs font-medium text-[#1C1917] hover:bg-[#E5DFD5]">
          <i className="bi bi-upload" />
          {uploading ? 'Uploading...' : 'Upload'}
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      </div>
      {err && <p className="text-xs text-red-600">{err}</p>}
      {value && (
        <img
          src={resolveAssetUrl(value)}
          alt="Preview"
          className="h-16 w-24 border border-[#E7E0D6] object-cover"
        />
      )}
    </div>
  );
};

export const ConfirmModal = ({ open, title = 'Confirm Delete', message, onConfirm, onCancel, loading }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#1C1917]/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm border border-[#E7E0D6] bg-white p-6 shadow-lg">
        <h3 className="font-editorial text-xl font-normal text-[#1C1917]">{title}</h3>
        <p className="mt-2 text-sm text-[#57534E]">{message || 'Are you sure? This action cannot be undone.'}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="border border-[#D6CFC4] bg-[#EFECE6] px-4 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#E5DFD5]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};
