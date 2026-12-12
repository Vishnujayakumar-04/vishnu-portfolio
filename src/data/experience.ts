// Source: Vishnu_J_DevOps_Engineer_Resume.pdf (December 2026), kept short on purpose:
// the resume has the full detail.

export interface Role {
  title: string;
  company: string;
  location: string;
  dates: string;
  /** ISO start date, for the <time> element. */
  start: string;
  current?: boolean;
  points: string[];
  tags?: string[];
}

export const roles: Role[] = [
  {
    title: 'AWS DevOps Engineer Intern',
    company: 'Lex Carta Private Limited (JustAct)',
    location: 'Chennai',
    dates: 'Sep 2026 – present',
    start: '2026-09',
    current: true,
    points: [
      'Maintain GitLab CI/CD pipelines and deploy Node.js apps on AWS EC2 and ECS.',
      'Monitor AWS with CloudWatch, CloudTrail and GuardDuty, and fix security findings.',
      'Run Wazuh SIEM and file integrity monitoring across 80+ company endpoints.',
      'Prepare evidence for SOC 2 and ISMS audits, and support staff with IT issues.',
    ],
    tags: ['AWS', 'GitLab CI/CD', 'ECS', 'Nginx', 'Wazuh', 'CloudWatch'],
  },
  {
    title: 'IT Support Intern',
    company: 'Integra Software Solutions',
    location: 'Puducherry',
    dates: 'Nov 2022',
    start: '2022-11',
    points: ['A 15-day internship in troubleshooting, help desk support and software maintenance.'],
  },
];
