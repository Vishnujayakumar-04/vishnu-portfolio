// Source: Vishnu_J_DevOps_Engineer_Resume.pdf (December 2026), trimmed to the main tools.
// The skills are grouped by the pipeline stage they belong to, in the order code moves through them.
import {
  siAnsible,
  siDocker,
  siGit,
  siGithubactions,
  siGitlab,
  siGnubash,
  siGrafana,
  siJenkins,
  siKubernetes,
  siLinux,
  siNginx,
  siNodedotjs,
  siPrometheus,
  siPython,
  siTerraform,
  type SimpleIcon,
} from 'simple-icons';

export interface Tool {
  name: string;
  /** Simple Icons has no AWS logos, so AWS services and a few others are shown by name only. */
  logo?: SimpleIcon;
}

export interface Stage {
  name: string;
  summary: string;
  tools: Tool[];
}

export const pipeline: Stage[] = [
  {
    name: 'Code',
    summary: 'Source control and scripting',
    tools: [
      { name: 'Git', logo: siGit },
      { name: 'Linux (Ubuntu)', logo: siLinux },
      { name: 'Bash', logo: siGnubash },
      { name: 'Python', logo: siPython },
      { name: 'Node.js', logo: siNodedotjs },
      { name: 'SQL' },
    ],
  },
  {
    name: 'Build',
    summary: 'CI pipelines and containers',
    tools: [
      { name: 'GitLab CI/CD', logo: siGitlab },
      { name: 'GitHub Actions', logo: siGithubactions },
      { name: 'Jenkins', logo: siJenkins },
      { name: 'Docker', logo: siDocker },
    ],
  },
  {
    name: 'Deploy',
    summary: 'Infrastructure as code and orchestration',
    tools: [
      { name: 'Terraform', logo: siTerraform },
      { name: 'Ansible', logo: siAnsible },
      { name: 'CloudFormation' },
      { name: 'Kubernetes', logo: siKubernetes },
      { name: 'Amazon ECS' },
      { name: 'Nginx', logo: siNginx },
    ],
  },
  {
    name: 'Run on AWS',
    summary: 'The cloud services I work with',
    tools: [
      { name: 'EC2' },
      { name: 'S3' },
      { name: 'IAM' },
      { name: 'VPC' },
      { name: 'RDS' },
      { name: 'Route 53' },
      { name: 'CloudFront' },
      { name: 'Lambda' },
    ],
  },
  {
    name: 'Monitor',
    summary: 'Metrics, logs and alerts',
    tools: [
      { name: 'CloudWatch' },
      { name: 'CloudTrail' },
      { name: 'Prometheus', logo: siPrometheus },
      { name: 'Grafana', logo: siGrafana },
    ],
  },
  {
    name: 'Secure',
    summary: 'SIEM and compliance',
    tools: [
      { name: 'Wazuh SIEM' },
      { name: 'GuardDuty' },
      { name: 'Amazon Inspector' },
      { name: 'SOC 2' },
      { name: 'ISMS' },
    ],
  },
];
