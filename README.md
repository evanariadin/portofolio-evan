# Evan Ariadin — Portfolio Website

A minimalist, professional personal portfolio for Evan Ariadin, a Cloud Engineering enthusiast and indie builder. Built with React, TypeScript, Vite, and Tailwind CSS.

## Project Overview

This portfolio showcases Evan's dual-track journey: cloud engineering fundamentals (Linux, networking, AWS, IaC, CI/CD) and indie MVP building. The site is designed to be clean, fast, accessible, and fully responsive across desktop, tablet, and mobile.

## Technology Stack

- **React 18** + **TypeScript** — UI framework with type safety
- **Vite** — Build tool and dev server
- **Tailwind CSS** — Utility-first styling
- **Lucide React** — Icons
- No heavy UI frameworks or runtime dependencies

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd evan-ariadin-portfolio

# Install dependencies
npm install
```

## Development Commands

```bash
# Start the dev server
npm run dev

# Type-check the project
npm run typecheck

# Run ESLint
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Build Instructions

```bash
npm run build
```

The output is generated in the `dist/` directory. This is a static site — no server runtime is required.

## How to Update Profile Data

All personal information is centralized in `src/data/profile.ts`.

Edit the `profile` object to update:

| Field | Description |
|---|---|
| `publicName` | Display name used everywhere ("Evan Ariadin") |
| `fullName` | Legal name, shown only in About Me |
| `university` | University name |
| `major` | Field of study |
| `statusType` | One of: `student`, `fresh_graduate`, `employed`, `freelancing`, `building` |
| `semester` | Current semester number (used in dynamic status text) |
| `expectedGraduation` | Graduation year |
| `jobTitle` | Job title (used for `employed` / `freelancing` status) |
| `company` | Company name (used for `employed` status) |
| `primaryFocus` | Primary focus area |
| `secondaryFocus` | Secondary focus area |
| `currentMvp` | Name of the MVP currently being built (leave empty to hide the badge) |
| `lastUpdated` | Last updated date string |
| `profileImage` | Path to the profile photo |
| `cvPath` | Path to the CV file |
| `email` | Contact email address |
| `socials` | Array of social links with label, URL, and icon type |

**Changing `statusType`** automatically updates the hero headline, status strip, and any dynamic status text throughout the site. No component-level edits needed.

### Naming Rules

- **Public name** ("Evan Ariadin") appears in the navbar, hero, footer, SEO metadata, and all branding.
- **Full legal name** ("Efansyah Purnomo Ariadin") appears exactly once, only in the About Me section via `profile.fullName`. Never duplicate it elsewhere.

## How to Replace the Profile Photo

1. Place your photo at `public/images/evan-profile.jpg`
2. The photo is referenced through `profile.profileImage` in `src/data/profile.ts`
3. Recommended: square aspect ratio, at least 800x800px
4. If the file is missing, an "EA" initials fallback is displayed automatically

## How to Add Projects

Edit `src/data/projects.ts`. Add entries to the `projects` array:

```typescript
{
  title: 'Project Name',
  description: 'What the project does and the problem it solves.',
  category: 'cloud',         // 'cloud' | 'devops' | 'fullstack' | 'mvp' | 'infrastructure'
  technologies: ['AWS', 'Docker', 'TypeScript'],
  image: '/images/project-name.jpg',    // optional
  githubUrl: 'https://github.com/...',   // optional
  liveDemoUrl: 'https://...',            // optional
  documentationUrl: 'https://...',       // optional
  status: 'in_progress',    // 'in_progress' | 'completed' | 'maintained' | 'archived'
  results: 'Reduced deploy time by 40%',  // optional, measurable results only
}
```

Only add real projects with real data. The section shows an empty state when the array is empty.

## How to Add Skills

Edit `src/data/skills.ts`. Skills are organized into categories with honest proficiency levels:

```typescript
{
  title: 'Category Name',
  skills: [
    { name: 'Skill Name', level: 'intermediate' },
    // level: 'learning' | 'familiar' | 'intermediate' | 'advanced'
  ],
}
```

Be honest with proficiency levels. Do not exaggerate.

## How to Add Credentials

Edit `src/data/credentials.ts`. Add entries to the `credentials` array:

```typescript
{
  name: 'Certificate Name',
  issuingOrganization: 'Organization',
  issueDate: 'Month Year',
  credentialUrl: 'https://...',     // optional, verification link
  credentialImage: '/images/...',   // optional
}
```

The credentials section is automatically hidden when the array is empty. Never fabricate certificates.

## How to Update the CV

1. Place your CV file at `public/cv-evan-ariadin.pdf`
2. The file path is set via `profile.cvPath` in `src/data/profile.ts`
3. The Hero section checks whether the file exists before showing the download button
4. If the file is missing, a "CV coming soon" notice is shown instead

## Deployment

This is a static site — the `dist/` directory can be deployed to any static host.

### Vercel

1. Push the repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Settings are pre-configured in `vercel.json`:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy

### Netlify

1. Push the repository to GitHub
2. Connect the repo in [Netlify](https://netlify.com)
3. Settings are pre-configured in `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy

### Cloudflare Pages

1. Push the repository to GitHub
2. Create a new project in [Cloudflare Pages](https://pages.cloudflare.com)
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Security headers are configured in `public/_headers`
6. Deploy

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Sticky nav with scroll-spy active states
│   ├── Hero.tsx            # Hero section with CV download detection
│   ├── ProfilePhoto.tsx    # Profile photo with initials fallback
│   ├── About.tsx           # About Me (only place full name appears)
│   ├── StatusStrip.tsx     # Compact status grid from profile data
│   ├── Projects.tsx        # Project cards or empty state
│   ├── Skills.tsx          # Skill bars with proficiency levels
│   ├── Credentials.tsx     # Credentials (hidden when empty)
│   ├── Contact.tsx         # Contact info + mailto form
│   └── Footer.tsx          # Footer with social links
├── data/
│   ├── profile.ts          # Centralized profile data + helpers
│   ├── projects.ts         # Project entries
│   ├── skills.ts           # Skill categories and levels
│   └── credentials.ts      # Credential entries
├── App.tsx                 # Root component with section layout
├── main.tsx                # Entry point
└── index.css               # Tailwind + custom styles
public/
├── favicon.svg             # EA monogram favicon
├── robots.txt              # Search engine directives
├── _headers                # Cloudflare Pages security headers
└── images/
    └── evan-profile.jpg    # Profile photo (add manually)
```

## License

Personal portfolio. All rights reserved.
