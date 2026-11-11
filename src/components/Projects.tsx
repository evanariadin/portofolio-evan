import {
  Github,
  ExternalLink,
  BookOpen,
  FolderOpen,
  CircleDot,
} from 'lucide-react';
import projects, {
  projectCategoryLabels,
  projectStatusLabels,
  type Project,
} from '@/data/projects';

function statusColor(status: Project['status']): string {
  switch (status) {
    case 'in_progress':
      return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'completed':
      return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    case 'maintained':
      return 'text-sky-600 bg-sky-50 border-sky-200';
    case 'archived':
      return 'text-ink-muted bg-surface-subtle border-accent-border';
    default:
      return 'text-ink-muted bg-surface-subtle border-accent-border';
  }
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-accent-border bg-white transition-all duration-200 hover:border-ink/15 hover:shadow-md">
      {project.image && (
        <div className="aspect-video w-full overflow-hidden bg-surface-subtle">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <span className="badge">
            {projectCategoryLabels[project.category]}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${statusColor(project.status)}`}
          >
            <CircleDot size={10} />
            {projectStatusLabels[project.status]}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-ink">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {project.description}
        </p>

        {project.results && (
          <p className="mt-3 rounded-lg bg-accent-soft px-3 py-2 text-xs font-medium text-sky-700">
            {project.results}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-surface-subtle px-2 py-1 text-xs font-medium text-ink-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <Github size={15} />
              Code
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}
          {project.documentationUrl && (
            <a
              href={project.documentationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <BookOpen size={15} />
              Docs
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  if (projects.length === 0) {
    return (
      <section
        id="projects"
        className="border-b border-accent-border bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="container-content">
          <p className="section-label mb-3">Projects</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Things I've built and deployed.
          </h2>

          <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-accent-border bg-surface-subtle px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-accent shadow-sm">
              <FolderOpen size={24} />
            </div>
            <p className="mt-5 max-w-md text-balance text-base text-ink-muted">
              Real projects with live links, tech stacks, and measurable results
              will be showcased here as they're completed. No placeholder work —
              only what's actually deployed.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="projects"
      className="border-b border-accent-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <p className="section-label mb-3">Projects</p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Things I've built and deployed.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-ink-muted">
          A curated collection of cloud engineering projects and indie MVPs —
          each one solving a real problem with production-ready infrastructure.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
