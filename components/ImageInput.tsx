import React, { useRef, useState } from 'react';
import { CameraIcon, UploadIcon } from './Icons';

interface ImageInputProps {
  onImageSelect: (file: File) => void;
  isLoading: boolean;
}

const ImageInput: React.FC<ImageInputProps> = ({ onImageSelect, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelect(e.target.files[0]);
    }
    // Reset inputs so the same file can be selected again if needed
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-3xl font-bold text-slate-800">Identify Plant Diseases</h2>
        <p className="text-slate-500">Take a photo or upload an image of a leaf to get an instant diagnosis.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Camera Button - Mobile Optimized */}
        <button
          disabled={isLoading}
          onClick={() => cameraInputRef.current?.click()}
          className="group relative flex flex-col items-center justify-center p-8 h-48 bg-emerald-600 rounded-3xl text-white shadow-xl hover:bg-emerald-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          <CameraIcon />
          <span className="mt-3 font-bold text-lg">Take Photo</span>
          <span className="text-xs opacity-80 mt-1">Use Camera</span>
        </button>

        {/* Upload Button */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`cursor-pointer flex flex-col items-center justify-center p-8 h-48 rounded-3xl border-2 border-dashed transition-all disabled:opacity-50
            ${isDragging 
              ? 'border-emerald-500 bg-emerald-50' 
              : 'border-slate-300 bg-white hover:border-emerald-400 hover:bg-slate-50'
            }
          `}
        >
           <UploadIcon />
           <span className="mt-3 font-bold text-lg text-slate-700">Upload Image</span>
           <span className="text-xs text-slate-500 mt-1">or drag & drop</span>
        </div>
      </div>

      {/* Hidden Input for File Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* Hidden Input for Camera Capture */}
      <input
        type="file"
        ref={cameraInputRef}
        onChange={handleFileChange}
        accept="image/*"
        capture="environment"
        className="hidden"
      />

       <div className="mt-8 bg-blue-50 p-4 rounded-xl flex items-start gap-3 text-sm text-blue-800">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0 mt-0.5">
          <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
        </svg>
        <p>For best results, ensure the leaf is clearly visible, well-lit, and in focus. Avoid blurry images or group shots of many plants.</p>
      </div>
    </div>
  );
};

export default ImageInput;