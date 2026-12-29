import type { Metadata } from 'next';
import Link from 'next/link';
import { resumes } from '@/resumes';
import { ArrowRightIcon } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Backend, Cloud / DevOps and general résumés.',
};

export default async function ResumesPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const q = ref ? `?ref=${encodeURIComponent(ref)}` : '';

  return (
    <div
      className="mx-auto px-6 pb-[clamp(64px,9vw,104px)] pt-[clamp(32px,6vw,64px)]"
      style={{ maxWidth: 1080 }}
    >
      <p
        className="mb-[10px] text-[12.5px] font-medium uppercase tracking-[0.09em]"
        style={{ color: 'var(--text-3)' }}
      >
        Résumé
      </p>
      <h1
        className="m-0 mb-10 font-medium leading-[1.12] tracking-[-0.02em]"
        style={{ fontSize: 'clamp(1.7rem, 3.6vw, 2.2rem)', color: 'var(--text)' }}
      >
        Pick the one that fits the role.
      </h1>

      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))' }}
      >
        {resumes.map((r) => (
          <div
            key={r.slug}
            className="flex flex-col overflow-hidden rounded-[14px] border"
            style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}
          >
            <Link href={`/resume/${r.slug}${q}`} className="block" aria-label={`Open ${r.label} résumé`}>
              <div className="relative h-[360px] overflow-hidden border-b" style={{ borderColor: 'var(--border)', background: '#fff' }}>
                <iframe
                  src={`${r.file}#toolbar=0&navpanes=0&view=FitH`}
                  title={`${r.label} résumé preview`}
                  className="pointer-events-none h-[720px] w-full origin-top"
                  tabIndex={-1}
                  loading="lazy"
                />
              </div>
            </Link>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <h2 className="m-0 text-[17px] font-medium" style={{ color: 'var(--text)' }}>
                {r.label}
              </h2>
              <p className="m-0 text-[14px]" style={{ color: 'var(--text-2)' }}>
                {r.bestFor}
              </p>
              <p className="m-0 text-[12.5px]" style={{ color: 'var(--text-3)' }}>
                Updated {r.updated}
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-3">
                <Link
                  href={`/resume/${r.slug}${q}`}
                  className="inline-flex items-center gap-2 rounded-btn px-[16px] py-[10px] text-[14px] font-medium no-underline transition-[filter] hover:brightness-110"
                  style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
                >
                  Open <ArrowRightIcon size={14} />
                </Link>
                <a
                  href={r.file}
                  download={r.download}
                  className="inline-flex items-center rounded-btn border px-[16px] py-[10px] text-[14px] no-underline transition-colors hover:bg-[var(--bg)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
                >
                  Download
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
