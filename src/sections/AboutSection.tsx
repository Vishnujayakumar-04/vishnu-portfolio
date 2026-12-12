import type { ReactNode } from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import Terminal from '../components/Terminal';
import { profile } from '../data/profile';

/* YAML colouring: keys in blueprint blue, punctuation dimmed, values in white. */
const Key = ({ children }: { children: ReactNode }) => <span className="text-accent-bright">{children}</span>;
const Dim = ({ children }: { children: ReactNode }) => <span className="text-white/40">{children}</span>;

const field = (key: string, value: string, indent = '') => (
  <>
    {indent}
    <Key>{key}</Key>
    <Dim>: </Dim>
    <span className="text-white/90">{value}</span>
  </>
);
const parent = (key: string) => (
  <>
    <Key>{key}</Key>
    <Dim>:</Dim>
  </>
);
const item = (value: string) => (
  <>
    {'  '}
    <Dim>- </Dim>
    <span className="text-white/90">{value}</span>
  </>
);

const yaml: ReactNode[] = [
  field('name', profile.name),
  field('role', profile.title),
  field('location', profile.shortLocation),
  parent('current'),
  field('title', 'DevOps Engineer Intern', '  '),
  field('company', 'Lex Carta (JustAct)', '  '),
  field('education', 'M.Sc. Computer Science'),
  field('languages', '[Tamil, English]'),
  parent('open_to'),
  ...profile.lookingFor.map(item),
];

const srText = (
  <dl>
    <dt>Based in</dt>
    <dd>{profile.shortLocation}</dd>
    <dt>Currently</dt>
    <dd>DevOps Engineer Intern, Lex Carta (JustAct)</dd>
    <dt>Education</dt>
    <dd>M.Sc. Computer Science</dd>
    <dt>Languages</dt>
    <dd>Tamil, English</dd>
    <dt>Open to</dt>
    <dd>{profile.lookingFor.join(', ')} roles</dd>
  </dl>
);

const AboutSection = () => (
  <Section id="about" title="About me">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
      <Reveal>
        <p className="text-[1.5rem] font-semibold leading-[1.4] tracking-tight text-white sm:text-[1.75rem]">
          I&apos;m a DevOps engineer from Chennai. I like making deployments reliable and keeping cloud systems secure
          and easy to monitor.
        </p>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white/70">
          I work as a DevOps Engineer Intern at Lex Carta (JustAct), mostly with AWS, GitLab CI/CD and Wazuh SIEM.
          Before that I finished an M.Sc. in Computer Science at Pondicherry University, and I keep learning by building
          my own projects on AWS.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <Terminal title="~/profile.yaml" command="cat profile.yaml" lines={yaml} srText={srText} />
      </Reveal>
    </div>
  </Section>
);

export default AboutSection;
