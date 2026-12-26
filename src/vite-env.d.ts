/// <reference types="vite/client" />

declare module '*.svg' {
  const content: string;
  export default content;
}


declare const __BUILD_DATE__: string;
