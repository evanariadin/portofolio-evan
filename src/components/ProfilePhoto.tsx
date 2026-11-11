import { useState } from 'react';
import profile from '@/data/profile';

interface ProfilePhotoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeClasses: Record<NonNullable<ProfilePhotoProps['size']>, string> = {
  sm: 'h-24 w-24 text-2xl',
  md: 'h-32 w-32 text-3xl',
  lg: 'h-40 w-40 text-4xl',
  xl: 'h-56 w-56 sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80 text-5xl',
};

export default function ProfilePhoto({ size = 'xl' }: ProfilePhotoProps) {
  const [imgError, setImgError] = useState(false);

  const initials = profile.publicName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/20 to-sky-200/30 blur-2xl ${
          size === 'xl' ? 'scale-110' : 'scale-105'
        }`}
        aria-hidden="true"
      />
      <div
        className={`relative overflow-hidden rounded-2xl border-2 border-accent/30 bg-surface-subtle shadow-sm ring-4 ring-white ${sizeClasses[size]}`}
      >
        {!imgError ? (
          <img
            src={profile.profileImage}
            alt={`${profile.publicName}, Cloud Engineering student and indie builder`}
            className="h-full w-full object-cover"
            onError={() => setImgError(true)}
            loading="eager"
            width={320}
            height={320}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-accent-soft font-bold text-accent">
            {initials}
          </div>
        )}
      </div>
    </div>
  );
}
