// ─── Résumés ─────────────────────────────────────────────────────────────────
// One entry per résumé. To update one, replace its PDF in public/ (same name)
// and bump `updated`. Share links look like taufi.dev/resume/backend?ref=name.
// ─────────────────────────────────────────────────────────────────────────────

export interface Resume {
  slug: string;      // URL: /resume/<slug>
  label: string;     // card / page title
  file: string;      // PDF in public/
  download: string;  // file name when downloaded
  bestFor: string;   // one line on when to send it
  updated: string;   // shown on the card
}

export const resumes: Resume[] = [
  {
    slug: 'backend',
    label: 'Backend Engineer',
    file: '/resume-backend.pdf',
    download: 'Taufik_Khan_Backend_Engineer.pdf',
    bestFor: 'Backend, API and Python / Go roles.',
    updated: 'Dec 2026',
  },
  {
    slug: 'cloud',
    label: 'Cloud / DevOps Engineer',
    file: '/resume-cloud.pdf',
    download: 'Taufik_Khan_Cloud_DevOps_Engineer.pdf',
    bestFor: 'DevOps, SRE, platform and cloud roles.',
    updated: 'Dec 2026',
  },
  {
    slug: 'general',
    label: 'General',
    file: '/resume.pdf',
    download: 'Taufik_Khan_Resume.pdf',
    bestFor: 'A broad overview across backend, DevOps and GenAI.',
    updated: 'Dec 2026',
  },
];

export const findResume = (slug: string) => resumes.find((r) => r.slug === slug);
