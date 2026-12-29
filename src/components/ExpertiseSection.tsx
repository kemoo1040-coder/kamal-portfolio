import { useState } from 'react';
import { FileText } from 'lucide-react';
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  PROCESS_STEPS,
  PROFILE,
  TOOL_LIST,
} from '../data/portfolio';

interface ExpertiseSectionProps {
  onOpenCv: () => void;
}

export function ExpertiseSection({ onOpenCv }: ExpertiseSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
      {/* Capabilities */}
      <section id="expertise" className="py-16 sm:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#A87318]">Capabilities</p>
            <h2 className="font-display mt-2 max-w-xl text-3xl font-bold tracking-tight text-[#0D0D0F] sm:text-5xl">
              From first hook to final frame.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#58585E] sm:text-[0.95rem]">
            A practical mix of creative direction, mobile cinematography, and post-production supporting the client work and creator channel above.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <article
              key={cap.number}
              className="flex flex-col rounded-2xl border border-[#E2E2DD] bg-white p-6"
            >
              <div className="text-xs text-[#58585E]">
                <span className="font-mono font-semibold text-[#A87318] tabular-nums">
                  {cap.number}
                </span>
                <span aria-hidden="true" className="mx-2 text-[#C8C8C2]">
                  /
                </span>
                <span>{cap.domain}</span>
              </div>
              <h3 className="font-display mt-4 text-xl font-bold tracking-tight text-[#0D0D0F]">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#58585E]">
                {cap.description}
              </p>
              <div className="mt-auto pt-5 text-xs font-medium text-[#58585E]">
                {cap.tools}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Creative Approach */}
      <section
        id="process"
        className="grid grid-cols-1 gap-10 border-t border-[#E2E2DD] py-16 sm:py-20 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-5">
          <p className="text-sm font-medium text-[#A87318]">Creative approach</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0D0D0F] sm:text-4xl">
            Every stage has a purpose.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#58585E] sm:text-[0.95rem]">
            Whether it’s a commercial reel or creator video, decisions follow the message, viewer retention, and final platform — not just transitions.
          </p>

          <div className="mt-8 rounded-2xl border border-[#E2E2DD] bg-white p-6">
            <div className="font-mono text-xs font-semibold text-[#A87318] tabular-nums">
              Stage {activeStep.number} of 04
            </div>
            <h3 className="font-display mt-2 text-xl font-bold text-[#0D0D0F]">
              {activeStep.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#58585E]">
              {activeStep.details}
            </p>
            <div className="mt-5 border-t border-[#E2E2DD] pt-4 text-xs">
              <span className="font-semibold text-[#0D0D0F]">Deliverable:</span>{' '}
              <span className="text-[#58585E]">{activeStep.deliverable}</span>
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#E2E2DD] border-y border-[#E2E2DD] lg:col-span-7">
          {PROCESS_STEPS.map((step, idx) => {
            const active = idx === activeStepIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStepIndex(idx)}
                className={`grid w-full cursor-pointer grid-cols-12 items-start gap-4 px-3 py-6 text-left transition-colors duration-150 ${
                  active ? 'bg-white' : 'hover:bg-white/60'
                }`}
              >
                <span
                  className={`col-span-2 font-mono text-sm font-semibold tabular-nums sm:col-span-1 ${
                    active ? 'text-[#A87318]' : 'text-[#58585E]'
                  }`}
                >
                  {step.number}.
                </span>
                <div className="col-span-10 sm:col-span-11">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#0D0D0F] sm:text-xl">
                      {step.title}
                    </h3>
                    <span
                      className={`shrink-0 text-xs font-medium ${
                        active ? 'text-[#A87318]' : 'text-[#58585E]'
                      }`}
                    >
                      {active ? 'Selected' : 'View'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#58585E]">
                    {step.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* About, Experience, Education & Tools */}
      <section id="about" className="py-10 pb-16 sm:pb-20">
        <div className="rounded-3xl border border-[#E2E2DD] bg-[#EDEDEA] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#A87318]">About &amp; journey</p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0D0D0F] sm:text-4xl">
                Built through curiosity, practice, and real projects.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#48484E] sm:text-[0.95rem]">
                {PROFILE.aboutSummary}
              </p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-[#D6D6CE] bg-[#0D0D10] p-2">
                <div className="flex items-center gap-4">
                  <img
                    src={PROFILE.aboutReelCoverUrl}
                    alt="Kamal Mohamed creator reel cover — Expected client"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-32 w-[72px] shrink-0 rounded-xl object-cover sm:h-36 sm:w-[82px]"
                  />
                  <div className="pr-3 text-white">
                    <div className="font-mono text-[11px] font-medium text-[#E0AA45]">
                      {PROFILE.handle}
                    </div>
                    <div className="font-display mt-1 text-base font-bold leading-snug">
                      Creator Reel &amp; Client Story
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">
                      Turning educational content and filmmaking breakdowns into real freelance collaborations.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 text-xs leading-relaxed text-[#58585E]">
                <span className="font-semibold text-[#0D0D0F]">Primary stack:</span>{' '}
                {TOOL_LIST.join('  ·  ')}
              </div>

              <div className="mt-4 text-xs text-[#58585E]">
                <span className="font-semibold text-[#0D0D0F]">Languages:</span> Arabic (Native) · English
              </div>

              <button
                type="button"
                onClick={onOpenCv}
                className="mt-7 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-[#0D0D0F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A87318]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Open full printable CV</span>
              </button>
            </div>

            <div className="space-y-8 lg:col-span-7">
              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#58585E] uppercase">
                  Experience
                </h3>
                <div className="mt-4 divide-y divide-[#D6D6CE] border-y border-[#D6D6CE]">
                  {EXPERIENCE.map((item) => (
                    <div key={item.role} className="py-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-lg font-bold text-[#0D0D0F]">
                          {item.role}
                        </h4>
                        <span className="font-mono text-xs text-[#58585E] tabular-nums">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-[#A87318]">
                        {item.organization}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#48484E]">
                        {item.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#A87318]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wider text-[#58585E] uppercase">
                  Education &amp; Training
                </h3>
                <div className="mt-4 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.title}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <div>
                        <div className="font-display text-base font-bold text-[#0D0D0F]">
                          {edu.title}
                        </div>
                        <div className="text-xs text-[#58585E]">{edu.institution}</div>
                      </div>
                      <span className="font-mono text-xs text-[#58585E] tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
