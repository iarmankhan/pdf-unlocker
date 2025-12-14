import React, { useCallback, useState } from "react";
import { Button } from "./ui/Button";

interface FileDropZoneProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onClearFile: () => void;
}

export const FileDropZone: React.FC<FileDropZoneProps> = ({
  onFileSelect,
  selectedFile,
  onClearFile,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile && droppedFile.type === "application/pdf") {
        onFileSelect(droppedFile);
      }
    },
    [onFileSelect]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        onFileSelect(e.target.files[0]);
      }
    },
    [onFileSelect]
  );

  // Helper to truncate filename
  const truncateFilename = (filename: string, maxLength = 30) => {
    if (filename.length <= maxLength) return filename;
    const ext = filename.slice(filename.lastIndexOf("."));
    const name = filename.slice(0, filename.lastIndexOf("."));
    const truncatedName = name.slice(0, maxLength - ext.length - 3) + "...";
    return truncatedName + ext;
  };

  if (selectedFile) {
    return (
      <div className="w-full rounded-lg border border-zinc-200 bg-white p-4 shadow-sm animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-zinc-100 text-zinc-500">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="12" y2="12" />
                <line x1="15" y1="15" x2="12" y2="12" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-900">
                {truncateFilename(selectedFile.name)}
              </p>
              <p className="text-xs text-zinc-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onClearFile();
            }}
            className="h-8 w-8 p-0 text-zinc-500 hover:text-red-600"
            title="Remove file"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => document.getElementById("file-input")?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        group relative flex flex-col items-center justify-center gap-4 py-8 px-4 w-full
        rounded-lg border border-dashed transition-all duration-200 cursor-pointer
        ${
          isDragging
            ? "border-zinc-900 bg-zinc-50"
            : "border-zinc-200 bg-transparent hover:border-zinc-400 hover:bg-zinc-50/50"
        }
      `}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-50 border border-zinc-100 group-hover:bg-white group-hover:border-zinc-200 transition-colors">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-zinc-400 group-hover:text-zinc-600 transition-colors"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="12" y2="12" />
          <line x1="15" y1="15" x2="12" y2="12" />
        </svg>
      </div>
      <div className="text-center space-y-1">
        <p className="text-sm font-medium text-zinc-900">
          Drop PDF here or click to browse
        </p>
        <p className="text-xs text-zinc-500">PDF files only</p>
      </div>
      <input
        id="file-input"
        type="file"
        className="hidden"
        accept=".pdf,application/pdf"
        onChange={handleInputChange}
      />
    </div>
  );
};
