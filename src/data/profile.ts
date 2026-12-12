// Contact details and links used across the site. Change them here only.
export const profile = {
  name: 'Vishnu J',
  title: 'AWS DevOps Engineer',
  location: 'Chennai, Tamil Nadu, India',
  shortLocation: 'Chennai, India',
  email: 'vishnujayakumar4104@gmail.com',
  github: 'https://github.com/Vishnujayakumar-04',
  linkedin: 'https://linkedin.com/in/vishnujayakumar04',
  languages: 'Tamil (native), English (professional)',
  /** Roles named in the resume summary. */
  seeking: 'entry-level DevOps, DevOps support, cloud support, SOC analyst (L1) and IT support roles',
  /** The same roles, short, for the About card. */
  lookingFor: ['DevOps', 'DevOps support', 'Cloud support', 'SOC analyst', 'IT support'],
} as const;

// Served from public/assets, so the URL is stable and shareable.
// To update the resume, replace public/assets/Vishnu_Resume.pdf (keep the name).
export const RESUME_URL = '/assets/Vishnu_Resume.pdf';
export const RESUME_DOWNLOAD_NAME = 'Vishnu_J_DevOps_Engineer_Resume.pdf';

