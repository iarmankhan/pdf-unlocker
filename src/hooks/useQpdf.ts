import { useState, useCallback, useRef } from "react";

// Load QPDF module via script tag (CommonJS module doesn't work well with Vite)
const loadQpdfScript = (): Promise<QpdfFactory> => {
  return new Promise((resolve, reject) => {
    // Check if already loaded
    if (window.Module) {
      resolve(window.Module);
      return;
    }

    const script = document.createElement("script");
    script.src = "/qpdf.js";
    script.onload = () => {
      // The script sets window.Module
      if (window.Module) {
        resolve(window.Module);
      } else {
        reject(new Error("QPDF module not found after loading script"));
      }
    };
    script.onerror = () => reject(new Error("Failed to load QPDF script"));
    document.head.appendChild(script);
  });
};

export function useQpdf() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const qpdfRef = useRef<QpdfInstance | null>(null);

  const initQpdf = async () => {
    if (qpdfRef.current) return qpdfRef.current;

    const createModule = await loadQpdfScript();

    const qpdf = await createModule({
      locateFile: () => "/qpdf.wasm",
      noInitialRun: true,
      preRun: [
        (module: QpdfInstance) => {
          if (module.FS) {
            try {
              module.FS.mkdir("/input");
              module.FS.mkdir("/output");
            } catch (e) {
              // Directories might already exist
            }
          }
        },
      ],
    });

    qpdfRef.current = qpdf;
    return qpdf;
  };

  const decryptPdf = useCallback(async (file: File, password?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const qpdf = await initQpdf();

      // Read the file into a Uint8Array
      const arrayBuffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);

      // Write input file to virtual filesystem
      const inputPath = "/input/encrypted.pdf";
      const outputPath = "/output/decrypted.pdf";

      // Clean up any previous files to avoid stale data
      try {
        qpdf.FS.unlink(inputPath);
      } catch (e) {
        /* ignore */
      }
      try {
        qpdf.FS.unlink(outputPath);
      } catch (e) {
        /* ignore */
      }

      qpdf.FS.writeFile(inputPath, uint8Array);

      // Build qpdf arguments for decryption
      const args = [inputPath, "--decrypt", outputPath];

      // Add password if provided
      if (password) {
        args.unshift(`--password=${password}`);
      }

      // Capture stderr for error messages
      let stderrOutput = "";
      const originalStderr = console.error;
      console.error = (...args) => {
        stderrOutput += args.join(" ") + "\n";
        originalStderr.apply(console, args);
      };

      // Run qpdf
      let exitCode;
      try {
        exitCode = qpdf.callMain(args);
      } finally {
        console.error = originalStderr;
      }

      // Check for specific error messages
      if (stderrOutput.includes("invalid password")) {
        throw new Error("Invalid password. Please try again.");
      }

      // Try to read the output file - QPDF may return non-zero for warnings
      // but still produce a valid output
      let decryptedData;
      try {
        decryptedData = qpdf.FS.readFile(outputPath);
      } catch (readErr) {
        // If we can't read the output, then it truly failed
        throw new Error(
          "Failed to decrypt PDF. Please check the password and try again."
        );
      }

      if (!decryptedData || decryptedData.length === 0) {
        throw new Error("Failed to decrypt PDF. The output file is empty.");
      }

      // Create blob and URL
      const blob = new Blob([decryptedData as unknown as BlobPart], {
        type: "application/pdf",
      });
      const url = URL.createObjectURL(blob);

      // Generate output filename
      const originalName = file.name.replace(/\.pdf$/i, "");
      const outputName = `${originalName}_unlocked.pdf`;

      setIsLoading(false);
      return { url, blob, filename: outputName };
    } catch (err) {
      setIsLoading(false);
      const errorMessage =
        (err as Error).message || "An error occurred while processing the PDF";
      setError(errorMessage);
      throw err;
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    decryptPdf,
    isLoading,
    error,
    clearError,
  };
}
