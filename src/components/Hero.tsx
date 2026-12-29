import { ArrowDownRight, FileText } from 'lucide-react';
import { HERO_METRICS, MARQUEE_ITEMS, PROFILE } from '../data/portfolio';
import { AnimatedCounter } from './AnimatedCounter';

interface HeroProps {
  onOpenCv: () => void;
}

export function Hero({ onOpenCv }: HeroProps) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pt-4 pb-12 sm:px-8 sm:pt-10 sm:pb-16 lg:pt-14">
      {/* Split Hero: photo first on mobile, balanced 2-column split on desktop */}
      <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-12">
        <div className="order-2 flex flex-col justify-between lg:order-1 lg:col-span-7">
          <div>
            <p className="text-sm font-medium text-[#58585E]">{PROFILE.roleLine}</p>

            <h1 className="font-display mt-3.5 max-w-2xl text-[clamp(2.2rem,5.2vw,4.35rem)] leading-[1.03] font-bold tracking-[-0.035em] text-[#0D0D0F] lg:mt-5">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#48484E] sm:text-[1.06rem]">
              {PROFILE.heroCopy}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#0D0D0F] px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-150 hover:bg-[#A87318] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87318]"
              >
                <span>Explore selected work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#D4D4CE] bg-white px-5 py-3 text-sm font-semibold whitespace-nowrap text-[#0D0D0F] transition-colors duration-150 hover:border-[#0D0D0F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87318]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View CV</span>
              </button>
            </div>
          </div>

          {/* Quiet social / availability row */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#E2E2DD] pt-5 text-sm">
            <span className="text-[#58585E]">
              {PROFILE.location} <span aria-hidden="true">·</span> Remote &amp; On-Site
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-medium text-[#0D0D0F]">
              <a
                href={PROFILE.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#A87318]"
              >
                TikTok
              </a>
              <span aria-hidden="true" className="text-[#C8C8C2]">
                /
              </span>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#A87318]"
              >
                Instagram
              </a>
              <span aria-hidden="true" className="text-[#C8C8C2]">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#A87318]"
              >
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-[#C8C8C2]">
                /
              </span>
              <a
                href={PROFILE.canvaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A87318] transition-colors hover:text-[#0D0D0F]"
              >
                Canva Videos
              </a>
            </div>
          </div>
        </div>

        {/* Portrait: shown first on phones, right column on desktop */}
        <div className="order-1 flex flex-col justify-end lg:order-2 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <img
              src={PROFILE.heroPortraitUrl}
              alt="Kamal Mohamed — high-key monochrome side-profile portrait"
              referrerPolicy="no-referrer"
              className="mx-auto max-h-[340px] w-auto object-contain object-bottom sm:max-h-[420px] lg:max-h-[520px]"
            />
            <div className="flex items-center justify-between border-t border-[#E2E2DD] pt-2.5 text-xs text-[#58585E]">
              <span className="font-medium text-[#0D0D0F]">{PROFILE.handle}</span>
              <span className="font-mono text-[11px] tabular-nums">{PROFILE.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column metric strip directly below the split */}
      <div className="mt-10 grid grid-cols-2 divide-y divide-[#E2E2DD] rounded-2xl border border-[#E2E2DD] bg-white lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label} className="px-5 py-5 sm:px-7 sm:py-6">
            <div className="font-mono text-2xl font-bold tracking-tight text-[#0D0D0F] tabular-nums sm:text-[2rem]">
              <AnimatedCounter target={metric.target} suffix={metric.suffix} />
            </div>
            <div className="mt-1 text-sm font-semibold text-[#0D0D0F]">{metric.label}</div>
            <div className="mt-0.5 text-xs text-[#58585E]">{metric.detail}</div>
          </div>
        ))}
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        className="mt-12 overflow-hidden border-y border-[#E2E2DD] py-3.5"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center gap-8 text-xs font-medium tracking-wide whitespace-nowrap text-[#58585E]"
            >
              <span>{item}</span>
              <span className="text-[#A87318]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
