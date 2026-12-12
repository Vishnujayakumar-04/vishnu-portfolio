import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { projects, type Project } from '../data/projects';

// A link to a repository says "View code"; a link to the profile root says what it is.
const isRepoUrl = (url: string) => new URL(url).pathname.split('/').filter(Boolean).length >= 2;

/* The project's architecture on one line. On hover, the hops light up in order, like a request passing through. */
const Flow = ({ steps }: { steps: string[] }) => (
  <ol aria-label="Architecture" className="mt-5 flex flex-wrap items-center gap-x-1.5 gap-y-2 rounded-xl border border-white/10 bg-ink-deep/70 p-3 font-mono text-xs">
    {steps.map((step, i) => (
      <li key={step} className="flex items-center gap-1.5">
        {i > 0 && <ArrowRight size={12} className="text-white/30" aria-hidden="true" />}
        <span
          style={{ transitionDelay: `${i * 120}ms` }}
          className="rounded-md border border-white/10 px-2 py-1 text-white/70 transition-colors duration-300 group-hover:border-signal-bright/40 group-hover:text-white"
        >
          {step}
        </span>
      </li>
    ))}
  </ol>
);

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-white/25 sm:p-7">
    <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
      <p className="font-mono text-xs text-white/55">{project.dates}</p>
      {project.status && (
        <p className="inline-flex items-center gap-1.5 rounded-full border border-signal-bright/40 bg-signal-bright/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-signal-bright">
          <span className="size-1.5 rounded-full bg-signal-bright" aria-hidden="true" />
          {project.status}
        </p>
      )}
    </div>

    <h3 className="mt-5 text-[1.375rem] font-bold leading-snug text-white">{project.name}</h3>
    <p className="mt-1 font-semibold text-accent-bright">{project.tagline}</p>
    <p className="mt-4 text-white/70">{project.summary}</p>

    {project.flow && <Flow steps={project.flow} />}

    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
      {project.tech.map((t) => (
        <li key={t} className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-white/75">
          {t}
        </li>
      ))}
    </ul>

    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group/link mt-auto inline-flex items-center gap-1.5 self-start pt-6 font-semibold text-white"
      >
        <span className="relative">
          {isRepoUrl(project.github) ? 'View code' : 'GitHub profile'}
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-signal-bright transition-transform duration-300 group-hover/link:scale-x-100"
          />
        </span>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="text-white/50 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-white"
        />
      </a>
    )}
  </article>
);

const ProjectsSection = () => (
  <Section id="projects" title="Projects" lead="Two AWS deployments, one in production at work, and a full-stack app.">
    <ul className="grid gap-6 lg:grid-cols-3">
      {projects.map((project, i) => (
        <li key={project.name}>
          <Reveal delay={i * 0.08} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);

export default ProjectsSection;
