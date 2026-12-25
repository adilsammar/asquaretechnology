// logo: path under src/assets, resolved in components with import.meta.glob('/src/assets/**/*.{svg,png,webp}')
// ponytail: Avalon has no official file yet (which Avalon is unconfirmed) and still uses the client's square webp
const webp = new Set(['avalon']);
const png = new Set(['suprema', 'yealink', 'grandstream', 'commscope', 'norden', 'techlogiks-canada']);
const b = (id, name, category) => ({ id, name, category, logo: `brands/${id}.${webp.has(id) ? 'webp' : png.has(id) ? 'png' : 'svg'}` });
export const brands = [
  b('hikvision', 'Hikvision', 'security'),
  b('dahua', 'Dahua', 'security'),
  b('wisenet', 'Wisenet', 'security'),
  b('suprema', 'Suprema', 'security'),
  b('zkteco', 'ZKTeco', 'security'),
  b('aruba', 'Aruba', 'network'),
  b('ubiquiti', 'Ubiquiti', 'network'),
  b('fortinet', 'Fortinet', 'network'),
  b('d-link', 'D-Link', 'network'),
  b('dell', 'Dell', 'network'),
  b('hp', 'HP', 'network'),
  b('starlink', 'Starlink', 'network'),
  b('techlogiks-canada', 'Techlogiks Canada', 'network'),
  b('avaya', 'Avaya', 'av'),
  b('grandstream', 'Grandstream', 'av'),
  b('yealink', 'Yealink', 'av'),
  b('polycom', 'Polycom', 'av'),
  b('samsung', 'Samsung', 'av'),
  b('panasonic', 'Panasonic', 'av'),
  b('avalon', 'Avalon', 'av'),
  b('apc', 'APC', 'power'),
  b('schneider-electric', 'Schneider Electric', 'power'),
  b('legrand', 'Legrand', 'power'),
  b('commscope', 'CommScope', 'power'),
  b('corning', 'Corning', 'power'),
  b('panduit', 'Panduit', 'power'),
  b('norden', 'Norden', 'power'),
];
export const brandCategories = [
  { id: 'network', name: 'Network' },
  { id: 'security', name: 'Security' },
  { id: 'av', name: 'AV' },
  { id: 'power', name: 'Power & Cabling' },
];
