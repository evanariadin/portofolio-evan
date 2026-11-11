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
      return 'text-amber-400 bg-amber-400/10 border-amber-400/30';
    case 'completed':
      return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
    case 'maintained':
      return 'text-accent bg-accent/10 border-accent/30';
    case 'archived':
      return 'text-gray-400 bg-white/5 border-white/15';
    default:
      return 'text-gray-400 bg-white/5 border-white/15';
  }
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm transition-all duration-200 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5">
      {project.image && (
        <div className="aspect-video w-full overflow-hidden bg-white/5">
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

        <h3 className="mt-3 text-lg font-semibold text-white">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        {project.results && (
          <p className="mt-3 rounded-lg bg-accent/10 px-3 py-2 text-xs font-medium text-red-300">
            {project.results}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-white/5 px-2 py-1 text-xs font-medium text-gray-400"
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-colors hover:text-white"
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-colors hover:text-accent"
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 transition-colors hover:text-white"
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
        className="border-b border-white/10 bg-black/30 backdrop-blur-sm py-16 sm:py-20 lg:py-24"
      >
        <div className="container-content">
          <p className="section-label mb-3">Projects</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Things I've built and deployed.
          </h2>

          <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/5 px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <FolderOpen size={24} />
            </div>
            <p className="mt-5 max-w-md text-balance text-base text-gray-400">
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
      className="border-b border-white/10 bg-black/30 backdrop-blur-sm py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <p className="section-label mb-3">Projects</p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Things I've built and deployed.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-gray-400">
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
