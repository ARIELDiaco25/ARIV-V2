/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP: string;
  readonly VITE_APP_VERSION: string;
  readonly VITE_BASE_URL: string;
  readonly VITE_MODULE: number;
  readonly VITE_SUBMODULE: number;
  readonly VITE_PROGRAM: number;
  readonly VITE_TOKEN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
