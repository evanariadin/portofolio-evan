import { Award, ExternalLink, Calendar } from 'lucide-react';
import credentials from '@/data/credentials';

export default function Credentials() {
  if (credentials.length === 0) {
    return null;
  }

  return (
    <section
      id="credentials"
      className="border-b border-white/10 bg-black/30 backdrop-blur-sm py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <p className="section-label mb-3">Credentials</p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Certificates & achievements.
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((cred) => (
            <article
              key={cred.name}
              className="flex flex-col rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 transition-all duration-200 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                  <Award size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-white">
                    {cred.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-gray-400">
                    {cred.issuingOrganization}
                  </p>
                </div>
              </div>

              {cred.credentialImage && (
                <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
                  <img
                    src={cred.credentialImage}
                    alt={cred.name}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="mt-4 flex items-center gap-1.5 text-xs text-gray-400">
                <Calendar size={13} />
                {cred.issueDate}
              </div>

              {cred.credentialUrl && (
                <a
                  href={cred.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-gray-400 transition-colors hover:text-accent"
                >
                  <ExternalLink size={15} />
                  Verify credential
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
