import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PROFILE, SERVICE_OPTIONS } from '../data/portfolio';

interface ContactFooterProps {
  onOpenCv: () => void;
}

export function ContactFooter({ onOpenCv }: ContactFooterProps) {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [projectNote, setProjectNote] = useState('');
  const [copied, setCopied] = useState(false);

  const composedMessage = `Hi Kamal, I’m reaching out about ${selectedService}.${
    projectNote.trim() ? ` Project details: ${projectNote.trim()}` : ''
  }`;

  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(composedMessage)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        `${PROFILE.email}\n\nSubject: ${selectedService} Inquiry\n${composedMessage}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `${selectedService} Inquiry`
      )}&body=${encodeURIComponent(composedMessage)}`;
    }
  };

  return (
    <footer id="contact" className="mx-auto max-w-[1200px] px-5 pt-4 pb-10 sm:px-8">
      <div className="rounded-3xl bg-[#0B0B0D] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#E0AA45]">
              Available for freelance &amp; remote projects
            </p>
            <h2 className="font-display mt-3 max-w-lg text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Have an idea? Let’s turn it into something worth watching.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65 sm:text-[0.95rem]">
              Available for commercial reels, real estate campaigns, mobile shooting, event coverage, monthly editing, and remote YouTube projects across Egypt, the Gulf, and beyond.
            </p>

            <div className="mt-8 space-y-2 text-sm text-white/75">
              <div>
                <span className="text-white/45">WhatsApp:</span>{' '}
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono hover:text-[#E0AA45]"
                >
                  {PROFILE.phoneDisplay}
                </a>
              </div>
              <div>
                <span className="text-white/45">Email:</span>{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-[#E0AA45]"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Quick Inquiry Composer */}
          <div className="rounded-2xl border border-white/10 bg-[#141418] p-5 sm:p-6 lg:col-span-6">
            <div className="text-xs font-semibold tracking-wide text-white/80">
              Start a quick project brief
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {SERVICE_OPTIONS.map((service) => {
                const active = selectedService === service;
                return (
                  <button
                    key={service}
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className={`min-h-9 cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#E0AA45] bg-[#E0AA45] text-[#0B0B0D]'
                        : 'border-white/12 bg-white/4 text-white/75 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {service}
                  </button>
                );
              })}
            </div>

            <label
              htmlFor="project-note"
              className="mt-5 block text-xs font-medium text-white/65"
            >
              Tell me about your timeline or idea (optional)
            </label>
            <textarea
              id="project-note"
              rows={3}
              value={projectNote}
              onChange={(e) => setProjectNote(e.target.value)}
              placeholder="e.g., 4 monthly reels for a specialty café in Cairo, shot on location..."
              className="mt-2 w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#E0AA45] focus:outline-none"
            />

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#E0AA45] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0B0B0D] transition-colors hover:bg-[#ebb95d]"
              >
                <span>Send on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/18 px-4 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:border-white/45"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#E0AA45]" aria-hidden="true" />
                    <span>Copied brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy email brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Site Links */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <div>© 2026 {PROFILE.name} · {PROFILE.location}</div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-medium text-white/75">
            <a
              href={PROFILE.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0AA45]"
            >
              TikTok
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0AA45]"
            >
              Instagram
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0AA45]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.canvaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0AA45]"
            >
              Canva
            </a>
            <a
              href={PROFILE.beaconsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E0AA45]"
            >
              Beacons
            </a>
            <button
              type="button"
              onClick={onOpenCv}
              className="cursor-pointer hover:text-[#E0AA45]"
            >
              CV
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
