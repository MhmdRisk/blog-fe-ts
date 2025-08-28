/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly API_HANDSHAKE_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
