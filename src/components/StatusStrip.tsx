import { GraduationCap, Target, Hammer, Calendar, UserCircle } from 'lucide-react';
import profile, { getStatusText } from '@/data/profile';

interface StatusItem {
  icon: typeof GraduationCap;
  label: string;
  value: string;
  show: boolean;
}

export default function StatusStrip() {
  const items: StatusItem[] = [
    {
      icon: UserCircle,
      label: 'Current status',
      value: getStatusText(profile),
      show: true,
    },
    {
      icon: GraduationCap,
      label: 'University',
      value: profile.university,
      show: true,
    },
    {
      icon: Target,
      label: 'Primary focus',
      value: profile.primaryFocus,
      show: true,
    },
    {
      icon: Hammer,
      label: 'Currently building',
      value: profile.currentMvp,
      show: Boolean(profile.currentMvp),
    },
    {
      icon: Calendar,
      label: 'Last updated',
      value: profile.lastUpdated,
      show: true,
    },
  ];

  const visible = items.filter((i) => i.show);

  return (
    <section className="border-b border-accent-border bg-white py-10 sm:py-12">
      <div className="container-content">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-accent-border bg-accent-border sm:grid-cols-2 lg:grid-cols-4">
          {visible.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-3 bg-white p-5 transition-colors hover:bg-surface-subtle"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {label}
                </p>
                <p className="mt-1 text-sm font-semibold text-ink break-words">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
