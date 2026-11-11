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
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 md:pb-20 lg:pt-36 lg:pb-24"
    >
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

            <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.publicName}
            </h1>

            <p className="mt-4 max-w-2xl text-balance text-base leading-relaxed text-gray-300 sm:text-lg lg:mx-0 mx-auto">
              {getHeroHeadline(profile)}
            </p>

            <p className="mt-4 max-w-xl text-balance text-sm leading-relaxed text-gray-400 sm:text-base lg:mx-0 mx-auto">
              I focus on building reliable infrastructure and practical software
              products through hands-on projects.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start justify-center">
              <a href="#projects" className="btn-primary w-full sm:w-auto">
                View Projects
                <ArrowRight size={16} />
              </a>

              {cvAvailable === null && (
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-400 sm:w-auto">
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-amber-400/30 bg-amber-400/10 px-5 py-2.5 text-sm font-medium text-amber-300 sm:w-auto"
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
