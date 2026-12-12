// Source: Vishnu_J_DevOps_Engineer_Resume.pdf (December 2026).

export interface Certification {
  title: string;
  issuer?: string;
  dates: string;
  detail: string;
  /** A scan of the certificate in public/assets, shown in a lightbox. */
  image?: string;
}

export const certifications: Certification[] = [
  {
    title: 'AWS and DevOps Training Program',
    dates: 'Feb – May 2026',
    detail: 'Hands-on training in AWS, Docker, Jenkins, Kubernetes, Terraform and CI/CD pipelines.',
  },
  {
    title: 'The Joy of Computing Using Python',
    issuer: 'NPTEL, IIT Madras',
    dates: 'Jul – Oct 2024',
    detail: '12-week certification course.',
    image: '/assets/THE JOY OF COMPUTING USING PYTHON.png',
  },
];

export interface Degree {
  degree: string;
  school: string;
  dates: string;
  grade: string;
}

export const education: Degree[] = [
  {
    degree: 'M.Sc. Computer Science',
    school: 'Pondicherry University, Puducherry',
    dates: '2024 – 2026',
    grade: 'CGPA 7.88',
  },
  {
    degree: 'Bachelor of Computer Applications',
    school: 'Sri Manakula Vinayagar Engineering College, Puducherry',
    dates: '2021 – 2024',
    grade: 'CGPA 7.92',
  },
];
