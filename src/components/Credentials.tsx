import { Award, ExternalLink, Calendar } from 'lucide-react';
import credentials from '@/data/credentials';

export default function Credentials() {
  if (credentials.length === 0) {
    return null;
  }

  return (
    <section
      id="credentials"
      className="border-b border-accent-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <p className="section-label mb-3">Credentials</p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Certificates & achievements.
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((cred) => (
            <article
              key={cred.name}
              className="flex flex-col rounded-xl border border-accent-border bg-white p-6 transition-all duration-200 hover:border-ink/15 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Award size={20} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-ink">
                    {cred.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {cred.issuingOrganization}
                  </p>
                </div>
              </div>

              {cred.credentialImage && (
                <div className="mt-4 overflow-hidden rounded-lg border border-accent-border">
                  <img
                    src={cred.credentialImage}
                    alt={cred.name}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="mt-4 flex items-center gap-1.5 text-xs text-ink-muted">
                <Calendar size={13} />
                {cred.issueDate}
              </div>

              {cred.credentialUrl && (
                <a
                  href={cred.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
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
