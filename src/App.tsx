import { useState, useCallback } from "react";
import { useQpdf } from "./hooks/useQpdf";
import { FileDropZone } from "./components/FileDropZone";
import { PasswordForm } from "./components/PasswordForm";
import { SuccessView } from "./components/SuccessView";

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [result, setResult] = useState<{
    url: string;
    filename: string;
  } | null>(null);

  const { decryptPdf, isLoading, error, clearError } = useQpdf();

  const handleFileSelect = useCallback(
    (selectedFile: File) => {
      if (selectedFile && selectedFile.type === "application/pdf") {
        setFile(selectedFile);
        setResult(null);
        clearError();
      }
    },
    [clearError]
  );

  const handleUnlock = async () => {
    if (!file) return;

    try {
      const decrypted = await decryptPdf(file, password);
      setResult(decrypted);
    } catch (err) {
      // Error is already set in the hook
    }
  };

  const handleDownload = () => {
    if (!result) return;

    const link = document.createElement("a");
    link.href = result.url;
    link.download = result.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    if (result?.url) {
      URL.revokeObjectURL(result.url);
    }
    setFile(null);
    setPassword("");
    setResult(null);
    clearError();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-zinc-50 font-sans text-zinc-900 selection:bg-zinc-200">
      <div className="w-full max-w-lg space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Unlock PDF</h1>
          <p className="text-zinc-500 text-sm">
            Secure, client-side decryption. No uploads.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm space-y-6">
          {!result ? (
            <>
              <FileDropZone
                onFileSelect={handleFileSelect}
                selectedFile={file}
                onClearFile={handleReset}
              />

              {file && (
                <PasswordForm
                  password={password}
                  setPassword={setPassword}
                  onUnlock={handleUnlock}
                  isLoading={isLoading}
                  error={error}
                />
              )}
            </>
          ) : (
            <SuccessView
              filename={result.filename}
              onDownload={handleDownload}
              onReset={handleReset}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
