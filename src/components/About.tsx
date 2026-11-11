import profile from '@/data/profile';

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-white/10 bg-black/30 backdrop-blur-sm py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <div className="mx-auto max-w-3xl">
          <p className="section-label mb-3">About Me</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Two tracks, one portfolio.
          </h2>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-gray-300 sm:text-lg">
            <p>
              I'm{' '}
              <span className="font-semibold text-white">
                {profile.fullName}
              </span>
              , publicly known as {profile.publicName}. I'm an{' '}
              {profile.major} student at {profile.university}.
            </p>
            <p>
              My week has two tracks. Monday to Friday I go deep into cloud
              engineering — Linux, networking, AWS, IaC, CI/CD, and deployment
              fundamentals. Saturday and Sunday I build and validate MVPs, the
              way indie founders do: ship small, measure, learn, repeat.
            </p>
            <p>
              I'm not collecting certificates for the sake of it. Every skill I
              add has to show up in a project, and every project has to answer a
              real problem. This portfolio is where both tracks meet: proof that
              I can deploy reliable systems and turn them into products people
              actually use.
            </p>
            <p>
              Currently open to cloud engineering internships, freelance MVP
              builds, and collaborations with other builders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
