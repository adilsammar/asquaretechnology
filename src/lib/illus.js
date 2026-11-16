// Which illustration (Illus.astro) stands for a service, a service group or a free-text photo note.
const BY_SERVICE = {
  'it-infrastructure-services': 'network', 'networking-solutions': 'network', 'structured-cabling-services': 'cabling',
  'cctv-camera-installation': 'cctv', 'best-biometric-access-control-system': 'access', 'conference-room-audio-video-setup': 'av',
  'led-screen-installation-company': 'screen', 'turnkey-workplace-technology-integrator': 'workplace', 'it-maintenance-amc': 'support',
  'starlink-installation': 'satellite',
};
const BY_GROUP = { it: 'network', security: 'cctv', av: 'av', workplace: 'workplace' };
const WORDS = [[/egress|door|access|biometric|fingerprint/i, 'access'], [/cctv|camera|surveillance/i, 'cctv'], [/led|signage|video wall/i, 'screen'],
  [/meeting|conference|\bav\b|audio/i, 'av'], [/starlink|satellite/i, 'satellite'], [/cabl|fibre|fiber/i, 'cabling'],
  [/fit-out|desk|workplace|office/i, 'workplace'], [/amc|maintenance|support/i, 'support'], [/rack|network|wi-?fi|server/i, 'network']];
export const illusFor = ({ service, group, note } = {}) =>
  BY_SERVICE[service] ?? BY_GROUP[group] ?? WORDS.find(([re]) => re.test(note ?? ''))?.[1] ?? 'network';
