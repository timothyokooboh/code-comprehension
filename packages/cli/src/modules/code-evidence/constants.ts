import picomatch from 'picomatch';

export const gitTimeoutMs = 2000;
export const maximumReachabilityChecks = 32;
export const gitOutputBytes = 4 * 1024 * 1024;

export const maximumSourceBytes = 2 * 1024 * 1024;
export const openingExcerptLines = 30;

// The same patterns drive Git exclusions and local evidence reads.
const privateEvidencePatterns = [
  '.git',
  '.comprehension',
  '.ssh',
  '.aws',
  '.gnupg',
  '.kube',
  '.env',
  '.env.*',
  '*.env',
  '.npmrc',
  '.pypirc',
  '.netrc',
  '_netrc',
  '.git-credentials',
  'credentials',
  'credentials.*',
  'secrets.json',
  'secrets.yml',
  'secrets.yaml',
  'service-account*.json',
  '*-firebase-adminsdk-*.json',
  'id_rsa',
  'id_dsa',
  'id_ecdsa',
  'id_ed25519',
  '*.pem',
  '*.key',
  '*.p12',
  '*.pfx',
  '*.jks',
  '*.keystore',
];

export const privateGitExclusions = privateEvidencePatterns.flatMap((pattern) => [
  ':(exclude,icase,glob)**/' + pattern,
  ':(exclude,icase,glob)**/' + pattern + '/**',
]);

export const matchesPrivateName = picomatch(privateEvidencePatterns, { dot: true, nocase: true });
