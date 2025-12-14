import React from "react";
import { Button } from "./ui/Button";

interface PasswordFormProps {
  password: string;
  setPassword: (password: string) => void;
  onUnlock: () => void;
  isLoading: boolean;
  error: string | null;
}

export const PasswordForm: React.FC<PasswordFormProps> = ({
  password,
  setPassword,
  onUnlock,
  isLoading,
  error,
}) => {
  return (
    <div className="w-full space-y-4 animate-in slide-in-from-bottom-2 fade-in duration-300">
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-zinc-900"
        >
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter file password"
          className="flex h-10 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          onKeyDown={(e) => e.key === "Enter" && !isLoading && onUnlock()}
          disabled={isLoading}
        />
      </div>

      <Button
        className="w-full"
        onClick={onUnlock}
        isLoading={isLoading}
        disabled={!password}
      >
        Unlock PDF
      </Button>

      {error && (
        <div className="rounded-md bg-red-50 p-3">
          <div className="flex items-center gap-2 text-sm text-red-900">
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
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p>{error}</p>
          </div>
        </div>
      )}
    </div>
  );
};
