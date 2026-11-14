// logo: path under src/assets, resolved in components with import.meta.glob('/src/assets/**/*.webp')
const c = (id, name, services = []) => ({ id, name, logo: `clients/${id}.webp`, services });
export const clients = [
  c('al-burj-properties', 'Al Burj Properties', ['AMC: surveillance']),
  c('al-khalil-group', 'Al Khalil Group', ['Networking', 'CCTV']),
  c('al-tawr-center', 'Al Tawr Center'),
  c('ayur-vaidya', 'Ayur Vaidya'),
  c('culines', 'Culines'),
  c('data-tel', 'Data Tel'),
  c('dhe-swagat', 'Dhe Swagat'),
  c('kathis', 'Kathis'),
  c('office-flux', 'Office Flux', ['Audio-visual', 'Background music', 'IT infrastructure']),
  c('open-master-games', 'Open Master Games'),
  c('service-4u', 'Service 4U', ['AMC: network, CCTV and vehicle detection']),
  c('space-deck', 'Space Deck'),
  c('tolia', 'Tolia', ['Audio-visual', 'Background music', 'Network', 'ERP', 'Servers']),
  c('wiz-kidz', 'Wiz Kidz'),
];
