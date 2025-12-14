/// <reference types="vite/client" />

declare global {
  interface QpdfInstance {
    FS: {
      mkdir: (path: string) => void;
      unlink: (path: string) => void;
      writeFile: (path: string, data: Uint8Array) => void;
      readFile: (path: string) => Uint8Array;
    };
    callMain: (args: string[]) => number;
  }

  interface QpdfFactory {
    (config: {
      locateFile: (path: string) => string;
      noInitialRun: boolean;
      preRun: Array<(module: QpdfInstance) => void>;
    }): Promise<QpdfInstance>;
  }

  interface Window {
    Module: QpdfFactory;
  }
}

export {};
