// Source: Vishnu_J_DevOps_Engineer_Resume.pdf (December 2026).

export interface Project {
  name: string;
  tagline: string;
  dates: string;
  /** A live status, shown as a badge. Only when it's true today. */
  status?: string;
  /** Two sentences at most: each project is kept short. */
  summary: string;
  tech: string[];
  /** The path traffic or data takes, left to right. Only where the summary states it. */
  flow?: string[];
  github?: string;
}

export const projects: Project[] = [
  {
    name: 'Wazuh SIEM monitoring',
    tagline: 'Security monitoring on AWS',
    dates: 'Sep – Nov 2026',
    status: 'In production',
    summary:
      'Deployed Wazuh on EC2 and enrolled 80+ company laptops and servers. Added file integrity rules with email alerts, and secured the server with SSM, KMS and S3 backups.',
    tech: ['Wazuh', 'EC2', 'SSM', 'KMS', 'IAM', 'S3'],
    flow: ['80+ endpoints', 'Wazuh agents', 'Wazuh manager on EC2', 'Email alerts'],
  },
  {
    name: 'Mangola',
    tagline: 'E-commerce deployment on AWS',
    dates: 'Mar 2026',
    summary:
      'A PHP e-commerce site on EC2 with Auto Scaling and a load balancer, backed by a multi-AZ RDS MySQL database. CloudFront and S3 serve static files.',
    tech: ['EC2', 'Auto Scaling', 'ELB', 'RDS', 'CloudFront', 'Route 53'],
    flow: ['Route 53', 'Load balancer', 'EC2 Auto Scaling', 'RDS MySQL (multi-AZ)'],
    github: 'https://github.com/Vishnujayakumar-04',
  },
  {
    name: 'TrekBuddy',
    tagline: 'AI-powered tourism platform',
    dates: 'Dec 2025 – Apr 2026',
    summary:
      'A cross-platform travel app with AI trip planning and a travel-assistant chatbot, built with React Native, Next.js and Firebase.',
    tech: ['React Native', 'Next.js', 'TypeScript', 'Firebase', 'Groq API'],
    github: 'https://github.com/Vishnujayakumar-04',
  },
];
