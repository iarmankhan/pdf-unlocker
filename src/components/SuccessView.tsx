import React from "react";
import { Button } from "./ui/Button";

interface SuccessViewProps {
  filename: string;
  onDownload: () => void;
  onReset: () => void;
}

export const SuccessView: React.FC<SuccessViewProps> = ({
  filename,
  onDownload,
  onReset,
}) => {
  const truncateFilename = (name: string, maxLength = 40) => {
    if (name.length <= maxLength) return name;
    return name.slice(0, maxLength - 3) + "...";
  };

  return (
    <div className="w-full max-w-md space-y-6 text-center animate-in zoom-in-95 duration-300">
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>

        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-zinc-900">PDF Unlocked!</h2>
          <p className="text-sm text-zinc-500 max-w-[280px] truncate mx-auto">
            {truncateFilename(filename)}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Button onClick={onDownload} className="w-full gap-2">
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
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download Unlocked PDF
        </Button>
        <Button variant="ghost" onClick={onReset} className="w-full">
          Unlock another file
        </Button>
      </div>
    </div>
  );
};
