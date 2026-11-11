import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  Cloud,
  Hammer,
  FileWarning,
} from 'lucide-react';
import profile, { getHeroHeadline } from '@/data/profile';
import ProfilePhoto from './ProfilePhoto';

export default function Hero() {
  const [cvAvailable, setCvAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(profile.cvPath, { method: 'HEAD' })
      .then((res) =>
        setCvAvailable(
          res.ok && (res.headers.get('content-type') ?? '').includes('pdf'),
        ),
      )
      .catch(() => setCvAvailable(false));
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-accent-border bg-white pt-28 pb-16 sm:pt-32 md:pb-20 lg:pt-36 lg:pb-24"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/5 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-sky-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-content relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="order-2 text-center lg:order-1 lg:text-left animate-slide-up">
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              <span className="badge-accent">
                <Cloud size={13} />
                Learning Cloud Engineering
              </span>
              {profile.currentMvp && (
                <span className="badge-accent">
                  <Hammer size={13} />
                  Currently Building {profile.currentMvp}
                </span>
              )}
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {profile.publicName}
            </h1>

            <p className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-ink-muted sm:text-lg lg:mx-0 mx-auto">
              {getHeroHeadline(profile)}
            </p>

            <p className="mt-4 max-w-xl text-balance text-sm leading-relaxed text-ink-muted sm:text-base lg:mx-0 mx-auto">
              I focus on building reliable infrastructure and practical software
              products through hands-on projects.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start justify-center">
              <a href="#projects" className="btn-primary w-full sm:w-auto">
                View Projects
                <ArrowRight size={16} />
              </a>

              {cvAvailable === null && (
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent-border bg-white px-5 py-2.5 text-sm font-medium text-ink-muted sm:w-auto">
                  <Download size={16} className="animate-pulse" />
                  Checking CV...
                </span>
              )}

              {cvAvailable && (
                <a
                  href={profile.cvPath}
                  className="btn-secondary w-full sm:w-auto"
                  download
                >
                  <Download size={16} />
                  Download CV
                </a>
              )}

              {cvAvailable === false && (
                <span
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-5 py-2.5 text-sm font-medium text-amber-700 sm:w-auto"
                  title="Add the CV file to the public folder to enable download"
                >
                  <FileWarning size={16} />
                  CV coming soon
                </span>
              )}

              <a href="#contact" className="btn-ghost w-full sm:w-auto">
                <Mail size={16} />
                Contact
              </a>
            </div>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:justify-end animate-fade-in">
            <ProfilePhoto size="xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
