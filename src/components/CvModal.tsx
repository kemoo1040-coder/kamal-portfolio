import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  HERO_METRICS,
  PROFILE,
  SKILLS_MATRIX,
} from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="cv-print-portal fixed inset-0 z-50 flex flex-col items-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      {/* Toolbar */}
      <div
        className="cv-print-toolbar sticky top-0 z-10 mb-4 flex w-full max-w-[820px] flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#141418] px-4 py-3 text-white shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-sm font-semibold">
          {PROFILE.name} — CV
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#E0AA45] px-3.5 py-1.5 text-xs font-semibold text-[#0B0B0D] transition-colors hover:bg-[#ebb95d]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <a
            href={PROFILE.cvFileUrl}
            download="Kamal_Mohamed_CV.html"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-white/50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download HTML</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV preview"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Printable A4 CV Sheet */}
      <article
        className="cv-print-sheet w-full max-w-[820px] rounded-xl border border-[#D9DDE4] bg-white p-6 text-[#2C313A] shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="border-b-2 border-[#14161A] pb-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="cv-modal-title"
                className="font-display text-3xl font-extrabold tracking-tight text-[#14161A]"
              >
                {PROFILE.firstName}{' '}
                <span className="font-normal text-[#383F4B]">{PROFILE.lastName}</span>
              </h2>
              <p className="mt-1 text-xs font-bold tracking-wider text-[#9A6B19] uppercase">
                Video Editor · Mobile Videographer · Short-Form Content Creator
              </p>
            </div>
            <div className="text-right text-xs leading-relaxed text-[#5A6270]">
              <div>{PROFILE.location}</div>
              <div>Available Remote &amp; On-Site</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#2C313A]">
            <a href={`tel:+${PROFILE.phoneRaw}`} className="font-mono hover:text-[#9A6B19]">
              {PROFILE.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#B4BCC8]">
              |
            </span>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-[#9A6B19]">
              {PROFILE.email}
            </a>
            <span aria-hidden="true" className="text-[#B4BCC8]">
              |
            </span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9A6B19]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-[#B4BCC8]">
              |
            </span>
            <a
              href={PROFILE.legacyPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded border border-[#9A6B19]/40 bg-[#F5EFE3] px-2 py-0.5 font-bold text-[#9A6B19] transition-colors hover:border-[#9A6B19] hover:bg-[#9A6B19] hover:text-white"
            >
              <span>Portfolio</span>
              <span aria-hidden="true" className="text-[#9A6B19]/50 group-hover:text-white/75">
                ·
              </span>
              <span className="font-semibold underline decoration-[#9A6B19]/50 underline-offset-2 group-hover:decoration-white/75">
                kemoo1040-coder.github.io
              </span>
            </a>
            <span aria-hidden="true" className="text-[#B4BCC8]">
              |
            </span>
            <a
              href={PROFILE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9A6B19]"
            >
              {PROFILE.handle}
            </a>
          </div>
        </header>

        {/* Key Metrics */}
        <div className="mt-5 grid grid-cols-2 divide-y divide-[#DFE3EA] rounded-lg border border-[#DFE3EA] bg-[#F6F7F9] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((m) => (
            <div key={m.label} className="px-3 py-3 text-center">
              <div className="font-mono text-base font-extrabold text-[#14161A] tabular-nums">
                {m.value}
              </div>
              <div className="text-[11px] font-medium text-[#5A6270]">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <section className="mt-6">
          <h3 className="border-b border-[#D9DDE4] pb-1.5 text-xs font-extrabold tracking-widest text-[#14161A] uppercase">
            Professional Summary
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-[#2C313A] sm:text-[13px]">
            Short-form Content Creator, Mobile Videographer, and Video Editor specializing in high-retention reels, commercial promos, and brand storytelling. Experienced across the full production pipeline — from hook scripting and on-site/iPhone filming to rhythm-based editing, VFX, AI visuals, sound design, and color grading — for clients in Egypt and Saudi Arabia across real estate, architecture, coffee/hospitality, fashion, and event coverage.
          </p>
        </section>

        {/* Work Experience */}
        <section className="mt-6">
          <h3 className="border-b border-[#D9DDE4] pb-1.5 text-xs font-extrabold tracking-widest text-[#14161A] uppercase">
            Work Experience
          </h3>
          <div className="mt-3 space-y-4">
            {EXPERIENCE.map((item) => (
              <div key={item.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-[#14161A]">{item.role}</span>{' '}
                    <span className="text-xs font-semibold text-[#9A6B19]">
                      — {item.organization}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#5A6270] tabular-nums">
                    {item.period}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-[#2C313A]">
                  {item.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Technical & Creative Skills */}
        <section className="mt-6">
          <h3 className="border-b border-[#D9DDE4] pb-1.5 text-xs font-extrabold tracking-widest text-[#14161A] uppercase">
            Technical &amp; Creative Skills
          </h3>
          <div className="mt-3 space-y-2 text-xs leading-relaxed">
            {SKILLS_MATRIX.map((row) => (
              <div key={row.label} className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                <span className="font-bold text-[#14161A] sm:col-span-4">{row.label}</span>
                <span className="text-[#2C313A] sm:col-span-8">{row.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-6">
          <h3 className="border-b border-[#D9DDE4] pb-1.5 text-xs font-extrabold tracking-widest text-[#14161A] uppercase">
            Education &amp; Courses
          </h3>
          <div className="mt-3 space-y-2.5 text-xs">
            {EDUCATION.map((edu) => (
              <div
                key={edu.title}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-[#14161A]">{edu.title}</div>
                  <div className="text-[#5A6270]">{edu.institution}</div>
                </div>
                <span className="font-mono text-[#5A6270] tabular-nums">{edu.period}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Links Footer */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9DDE4] pt-4 text-xs text-[#5A6270]">
          <span className="font-bold tracking-wider text-[#14161A] uppercase">
            Selected Work &amp; Links
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold text-[#9A6B19]">
            <a
              href={PROFILE.legacyPortfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline decoration-[#9A6B19] decoration-1 underline-offset-2"
            >
              Portfolio
            </a>
            <a href={PROFILE.canvaUrl} target="_blank" rel="noopener noreferrer">
              Canva Portfolio
            </a>
            <a href={PROFILE.beaconsUrl} target="_blank" rel="noopener noreferrer">
              Beacons Hub
            </a>
            <a href={PROFILE.tiktokUrl} target="_blank" rel="noopener noreferrer">
              TikTok
            </a>
            <a href={PROFILE.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={PROFILE.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </footer>
      </article>
    </div>
  );
}
