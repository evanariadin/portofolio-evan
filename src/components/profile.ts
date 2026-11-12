export type StatusType =
  | 'student'
  | 'fresh_graduate'
  | 'employed'
  | 'freelancing'
  | 'building';

export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'website';
}

export interface ProfileData {
  publicName: string;
  fullName: string;
  university: string;
  major: string;
  statusType: StatusType;
  semester: number;
  expectedGraduation: number;
  jobTitle: string;
  company: string;
  primaryFocus: string;
  secondaryFocus: string;
  currentMvp: string;
  lastUpdated: string;
  profileImage: string;
  cvPath: string;
  email: string;
  socials: SocialLink[];
}

const profile: ProfileData = {
  publicName: 'Evan Ariadin',
  fullName: 'Efansyah Purnomo Ariadin',
  university: 'Universitas Alma Ata Yogyakarta',
  major: 'Information Systems',
  statusType: 'student',
  semester: 3,
  expectedGraduation: 2028,
  jobTitle: 'Student',
  company: '',
  primaryFocus: 'Cloud Engineering',
  secondaryFocus: 'Indie MVP Building',
  currentMvp: 'Rentalpedia',
  lastUpdated: 'November 2026',
  profileImage: '/images/evan-profile.png',
  cvPath: '/cv-evan-ariadin.pdf',
  email: 'me@evanariadin.my.id',
  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/evanariadin',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/evanariadin',
      icon: 'linkedin',
    },
  ],
};

export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function getStatusText(p: ProfileData): string {
  switch (p.statusType) {
    case 'student':
      return `${ordinal(p.semester)}-semester ${p.major} student`;
    case 'fresh_graduate':
      return `${p.major} graduate`;
    case 'employed':
      return `${p.jobTitle} at ${p.company}`;
    case 'freelancing':
      return `Freelance ${p.jobTitle}`;
    case 'building':
      return 'Independent Builder';
    default:
      return '';
  }
}

export function getHeroHeadline(p: ProfileData): string {
  const status = getStatusText(p);
  return `${status} at ${p.university} — building cloud-native systems and shipping bootstrapped MVPs.`;
}

export default profile;
