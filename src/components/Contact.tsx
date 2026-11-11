import { useState, type FormEvent } from 'react';
import { Mail, Github, Linkedin, ExternalLink, Send, Info } from 'lucide-react';
import profile from '@/data/profile';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  website: ExternalLink,
} as const;

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="border-b border-white/10 bg-black/30 backdrop-blur-sm py-16 sm:py-20 lg:py-24"
    >
      <div className="container-content">
        <p className="section-label mb-3">Contact</p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let's build something together.
        </h2>
        <p className="mt-4 max-w-2xl text-base text-gray-400">
          Open to cloud engineering internships, freelance MVP builds, and
          collaborations. Reach out through any of the channels below or use the
          form.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-4 transition-colors hover:border-accent/40 hover:bg-black/40"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Email
                </p>
                <p className="text-sm font-semibold text-white truncate">
                  {profile.email}
                </p>
              </div>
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
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-4 transition-colors hover:border-accent/40 hover:bg-black/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                      {social.label}
                    </p>
                    <p className="text-sm font-semibold text-white truncate">
                      {social.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-white/10 bg-black/30 backdrop-blur-sm p-6 sm:p-7"
            noValidate
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-white"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-white"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-white"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                <Send size={16} />
                Send Message
              </button>

              <p className="flex items-start gap-2 text-xs text-gray-400">
                <Info size={14} className="mt-0.5 shrink-0" />
                This form opens your email client with the message pre-filled. No
                data is stored or sent to a server.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
