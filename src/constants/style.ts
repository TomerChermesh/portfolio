export const ICON_STYLE: {fontSize: number} = { fontSize: 32 }
export const CENTER_ICON_STYLE: {fontSize: number} = { fontSize: 64 }

// IBM Plex. Sans for all text: headings, labels, buttons, dates, footer.
// Mono only for literal code, paths and web addresses (the ~/tomerchermesh/... card bars, the install command, skill ids, project URLs),
// so the type is one family everywhere and Mono always means "this is code". Self-hosted through @fontsource, loaded in main.tsx
export const FONT_SANS: string = '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif'
export const FONT_MONO: string = '"IBM Plex Mono", ui-monospace, Menlo, monospace'
