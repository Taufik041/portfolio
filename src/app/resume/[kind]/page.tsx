import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findResume, resumes } from '@/resumes';
import { person } from '@/content';

export function generateStaticParams() {
  return resumes.map((r) => ({ kind: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ kind: string }>;
}): Promise<Metadata> {
  const { kind } = await params;
  const r = findResume(kind);
  if (!r) return {};
  return {
    title: `${r.label} résumé`,
    description: `${person.name} - ${r.label} résumé. ${r.bestFor}`,
  };
}

export default async function ResumeViewer({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = await params;
  const r = findResume(kind);
  if (!r) notFound();

  return (
    <div className="mx-auto px-6 pb-10 pt-6" style={{ maxWidth: 1080 }}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/resume"
            className="text-[13.5px] no-underline hover:text-[var(--text)]"
            style={{ color: 'var(--text-3)' }}
          >
            ← All résumés
          </Link>
          <h1 className="m-0 mt-1 text-[20px] font-medium" style={{ color: 'var(--text)' }}>
            {person.name} · {r.label}
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={r.file}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-btn border px-[16px] py-[10px] text-[14px] no-underline transition-colors hover:bg-[var(--surface)]"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
          >
            Open PDF
          </a>
          <a
            href={r.file}
            download={r.download}
            className="inline-flex items-center rounded-btn px-[16px] py-[10px] text-[14px] font-medium no-underline transition-[filter] hover:brightness-110"
            style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            Download
          </a>
        </div>
      </div>
      <iframe
        src={`${r.file}#view=FitH`}
        title={`${r.label} résumé`}
        className="w-full rounded-[12px] border"
        style={{ borderColor: 'var(--border)', height: 'calc(100vh - 180px)', minHeight: 600, background: '#fff' }}
      />
    </div>
  );
}
