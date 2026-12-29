import { useState } from 'react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import {
  ADDITIONAL_CREDITS,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { CinemaPlate } from './CinemaPlate';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'product', label: 'Product' },
  { id: 'events', label: 'Events' },
  { id: 'personal', label: 'Personal Film' },
];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-[#A87318]">Selected work</p>
          <h2 className="font-display mt-2 max-w-xl text-3xl font-bold tracking-tight text-[#0D0D0F] sm:text-5xl">
            Work built to hold attention.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#58585E] sm:text-[0.95rem]">
          Commercial campaigns, architectural showcases, product reels, event coverage, and personal visual studies across Egypt and Saudi Arabia.
        </p>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E2DD] pb-4">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EDEDEB] p-1"
        >
          {FILTER_OPTIONS.map((opt) => {
            const count =
              opt.id === 'all'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === opt.id).length;
            const active = category === opt.id;
            return (
              <button
                key={opt.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(opt.id)}
                className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A87318] ${
                  active
                    ? 'bg-white text-[#0D0D0F] shadow-sm'
                    : 'text-[#58585E] hover:text-[#0D0D0F]'
                }`}
              >
                <span>{opt.label}</span>
                <span className="font-mono text-[11px] opacity-65 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.canvaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-[#A87318]/40 bg-[#F5EFE3] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-[#9A6B19] transition-colors hover:border-[#A87318] hover:bg-[#A87318] hover:text-white"
          >
            <span>Watch videos on Canva</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <div className="inline-flex items-center gap-1 rounded-lg bg-[#EDEDEB] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-[#0D0D0F] shadow-sm'
                  : 'text-[#58585E] hover:text-[#0D0D0F]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Editorial index list view"
              aria-pressed={viewMode === 'list'}
              className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-[#0D0D0F] shadow-sm'
                  : 'text-[#58585E] hover:text-[#0D0D0F]'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {filteredProjects.map((project) => {
            const isFullWidth =
              project.layout === 'wide-triptych' || project.layout === 'cinema';
            const spanClass = isFullWidth ? 'md:col-span-12' : 'md:col-span-6';

            return (
              <article
                key={project.id}
                className={`group flex flex-col rounded-2xl border border-[#E2E2DD] bg-white p-3.5 transition-colors duration-200 hover:border-[#0D0D0F]/35 sm:p-4 ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="flex h-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87318]"
                >
                  {/* Project Plates */}
                  <div className="w-full overflow-hidden rounded-xl bg-[#F0F0EC] p-2.5 sm:p-3">
                    {project.layout === 'wide-triptych' && (
                      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                        {project.frames.map((frame) => (
                          <CinemaPlate
                            key={frame.id}
                            theme={frame.theme}
                            aspect="9:16"
                            label={frame.label.split(' · ')[1] || frame.label}
                            timecode={frame.timecode}
                            imageSrc={frame.imageSrc}
                            imagePosition="top"
                            alt={`${project.client} — ${frame.label}`}
                            compact
                            className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                          />
                        ))}
                      </div>
                    )}

                    {project.layout === 'triptych' && (
                      <div className="grid grid-cols-3 gap-2">
                        {project.frames.map((frame) => (
                          <CinemaPlate
                            key={frame.id}
                            theme={frame.theme}
                            aspect="9:16"
                            label={frame.label.split(' · ')[1] || frame.label}
                            imageSrc={frame.imageSrc}
                            alt={`${project.client} — ${frame.label}`}
                            compact
                          />
                        ))}
                      </div>
                    )}

                    {project.layout === 'diptych' && (
                      <div className="grid grid-cols-2 gap-2.5">
                        {project.frames.map((frame) => (
                          <CinemaPlate
                            key={frame.id}
                            theme={frame.theme}
                            aspect={frame.aspect}
                            label={frame.label.split(' · ')[1] || frame.label}
                            imageSrc={frame.imageSrc}
                            imagePosition="top"
                            alt={`${project.client} — ${frame.label}`}
                            compact
                          />
                        ))}
                      </div>
                    )}

                    {project.layout === 'single-tall' && (
                      <div className="mx-auto max-w-[300px]">
                        <CinemaPlate
                          theme={project.frames[0].theme}
                          aspect="9:16"
                          label={project.frames[0].label}
                          timecode={project.frames[0].timecode}
                          imageSrc={project.frames[0].imageSrc}
                          overlayPosition="top"
                          alt={`${project.client} — ${project.title}`}
                        />
                      </div>
                    )}

                    {project.layout === 'cinema' && (
                      <CinemaPlate
                        theme={project.frames[0].theme}
                        aspect="wide-banner"
                        label={project.frames[0].label}
                        timecode={project.frames[0].timecode}
                        imageSrc={project.frames[0].imageSrc}
                        alt={`${project.client} — ${project.title}`}
                        className="w-full"
                      />
                    )}
                  </div>

                  {/* Metadata & Copy (Zero Pill Enclosures) */}
                  <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#58585E]">
                      <span>
                        <span className="font-mono text-[#A87318] tabular-nums">
                          {project.index}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-[#C8C8C2]">
                          /
                        </span>
                        {project.categoryLabel}
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        {project.location}
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        {project.formatLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0D0D0F] transition-colors group-hover:text-[#A87318]">
                        <span>Case study</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-[#0D0D0F] sm:text-2xl">
                      {project.client} — {project.title}
                    </h3>

                    <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#58585E]">
                      {project.summary}
                    </p>

                    <div className="mt-auto pt-4 text-xs font-medium text-[#58585E]">
                      {project.deliverables.join('  ·  ')}
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        /* Editorial Index List View */
        <div className="mt-4 divide-y divide-[#E2E2DD] border-b border-[#E2E2DD]">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group grid w-full cursor-pointer grid-cols-1 items-center gap-4 py-6 text-left transition-colors hover:bg-white/70 sm:px-3 md:grid-cols-12"
            >
              <div className="font-mono text-xs font-semibold text-[#A87318] tabular-nums md:col-span-1">
                {project.index}
              </div>
              <div className="flex items-center gap-3.5 md:col-span-4">
                {project.frames[0].imageSrc && (
                  <img
                    src={project.frames[0].imageSrc}
                    alt={`${project.client} cover thumbnail`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-14 shrink-0 rounded-lg border border-[#E2E2DD] object-cover object-top ${
                      project.layout === 'cinema' ? 'w-24' : 'w-11'
                    }`}
                  />
                )}
                <div className="min-w-0">
                  <h3 className="font-display truncate text-xl font-bold tracking-tight text-[#0D0D0F] group-hover:text-[#A87318]">
                    {project.client}
                  </h3>
                  <p className="truncate text-sm text-[#58585E]">{project.title}</p>
                </div>
              </div>
              <div className="text-xs text-[#58585E] md:col-span-4">
                {project.categoryLabel} · {project.location} · {project.formatLabel}
              </div>
              <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                <span className="font-mono text-xs text-[#58585E] tabular-nums">
                  {project.year}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D0D0F] group-hover:text-[#A87318]">
                  <span>Inspect</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Additional Credits Line */}
      <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E2E2DD] pt-6 sm:grid-cols-2">
        {ADDITIONAL_CREDITS.map((credit) => (
          <div key={credit.client} className="text-sm leading-relaxed">
            <span className="font-semibold text-[#0D0D0F]">{credit.client}</span>
            <span aria-hidden="true" className="mx-2 text-[#A87318]">
              ·
            </span>
            <span className="text-[#58585E]">{credit.scope}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
