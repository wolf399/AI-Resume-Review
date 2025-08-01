import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const formatSize = (bytes: number): string => {
  const kb = bytes / 1024;
  const mb = kb / 1024;
  return mb >= 1 ? `${mb.toFixed(2)} MB` : `${kb.toFixed(2)} KB`;
};

interface FileUploaderProps {
  onFileSelect: (file: File | null) => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect }) => {
  const [file, setFile] = useState<File | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0];
      setFile(selectedFile);
      onFileSelect(selectedFile);
      showToast('File uploaded successfully!');
    }
  }, [onFileSelect]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false,
    onDrop,
  });

  return (
    <div className="w-full relative">
      <div
        {...getRootProps()}
        className={`transition-all duration-300 border-2 border-dashed rounded-md p-6 flex flex-col items-center justify-center cursor-pointer
        ${isDragActive ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'}`}
      >
        <input {...getInputProps()} />

        {!file && (
          <>
            <img src="/icons/info.svg" alt="Upload" className="w-20 h-20 opacity-80 mb-4" />
            <p className="text-lg text-gray-600">
              {isDragActive ? 'Drop the PDF here...' : 'Drag & drop a PDF here, or click to select'}
            </p>
          </>
        )}

        {file && (
          <div className="flex flex-col items-center">
            <CheckCircleIcon className="w-10 h-10 text-green-500 mb-2" />
            <p className="text-lg text-gray-800 font-medium">{file.name}</p>
            <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
          </div>
        )}
      </div>

      {toastMsg && (
        <div className="absolute top-2 right-2 flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg animate-fadeIn">
          <CheckCircleIcon className="w-5 h-5" />
          <span>{toastMsg}</span>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FileUploader;