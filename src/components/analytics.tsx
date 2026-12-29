'use client';

import { Analytics } from '@vercel/analytics/next';

// Vercel Analytics drops query strings, so a share link like
// /resume/backend?ref=vaishali is reported as the page /resume/backend/ref/vaishali.
// That makes each person's visit show up on its own in the Pages list.
export function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        try {
          const url = new URL(event.url);
          const ref = url.searchParams.get('ref');
          if (!ref) return event;
          const clean = ref.toLowerCase().replace(/[^a-z0-9-_]/g, '').slice(0, 40);
          url.searchParams.delete('ref');
          url.pathname = `${url.pathname.replace(/\/$/, '')}/ref/${clean || 'unknown'}`;
          return { ...event, url: url.toString() };
        } catch {
          return event;
        }
      }}
    />
  );
}
