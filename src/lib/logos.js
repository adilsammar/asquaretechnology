// Shared logo helpers: resolve a data/*.js `logo` path ("brands/x.webp", "clients/y.webp") to its image metadata.
const logos = import.meta.glob('/src/assets/{brands,clients}/*.{svg,png,webp}', { eager: true });
export const logoSrc = (logo) => logos[`/src/assets/${logo}`].default;
// Render at the file's own aspect ratio, capped at 240px wide so small logos are never upscaled.
export const logoDims = (m) => { const w = Math.min(m.width, 240); return { width: w, height: Math.round((w * m.height) / m.width) }; };
