import { Mail, Github, Linkedin, ExternalLink, ArrowUp } from 'lucide-react';
import profile from '@/data/profile';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  website: ExternalLink,
} as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent-border bg-surface-subtle">
      <div className="container-content py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
                EA
              </span>
              <span className="text-lg font-bold tracking-tight text-ink">
                {profile.publicName}
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
              {profile.primaryFocus} enthusiast and indie builder. Open to cloud
              engineering internships, freelance MVP builds, and collaborations.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-white text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              {profile.socials.map((social) => {
                const Icon =
                  socialIconMap[social.icon as keyof typeof socialIconMap];
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-accent-border bg-white text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-ink">
              Navigate
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Skills', href: '#skills' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-accent-border pt-6 sm:flex-row">
          <p className="text-xs text-ink-muted">
            &copy; {year} {profile.publicName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-ink-muted">
              Last updated {profile.lastUpdated}
            </p>
            <a
              href="#home"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent-border bg-white text-ink-muted transition-colors hover:border-accent/40 hover:text-accent"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
