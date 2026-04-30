/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ADSTERRA_SCRIPT_URL: string;
  readonly VITE_ADSTERRA_SCRIPT_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
