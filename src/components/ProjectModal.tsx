import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { PROFILE, ProjectItem } from '../data/portfolio';
import { parseVideoUrl } from '../utils/videoEmbed';
import { CinemaPlate } from './CinemaPlate';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    setFrameIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && project.frames.length > 1) {
        setFrameIndex((i) => (i + 1) % project.frames.length);
      }
      if (e.key === 'ArrowLeft' && project.frames.length > 1) {
        setFrameIndex((i) => (i - 1 + project.frames.length) % project.frames.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeFrame = project.frames[frameIndex] || project.frames[0];
  const whatsappHref = `${PROFILE.whatsappUrl}?text=${encodeURIComponent(
    `Hi Kamal, I saw your "${project.client} — ${project.title}" project and would love to discuss a similar ${project.whatsappTopic.toLowerCase()}.`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="min-w-0 text-xs text-white/65">
            <span className="font-mono text-[#E0AA45] tabular-nums">{project.index}</span>
            <span aria-hidden="true" className="mx-2 text-white/25">
              /
            </span>
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span>{project.location}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project lightbox"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="grid flex-1 grid-cols-1 gap-8 overflow-y-auto p-5 sm:p-7 lg:grid-cols-12">
          {/* Media Stage */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="w-full">
              <div
                className={
                  activeFrame.aspect === '16:9' || activeFrame.aspect === 'wide-banner'
                    ? 'mx-auto w-full'
                    : 'mx-auto max-w-[310px]'
                }
              >
                {activeFrame.videoUrl ? (
                  (() => {
                    const source = parseVideoUrl(activeFrame.videoUrl);
                    const aspectClass =
                      activeFrame.aspect === 'wide-banner'
                        ? 'aspect-[777/266]'
                        : activeFrame.aspect === '16:9'
                          ? 'aspect-video'
                          : activeFrame.aspect === '4:5'
                            ? 'aspect-[4/5]'
                            : 'aspect-[9/16]';

                    return source.kind === 'iframe' ? (
                      <iframe
                        src={source.src}
                        title={`${project.client} — ${activeFrame.label} (${source.provider})`}
                        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                        allowFullScreen
                        className={`w-full rounded-xl border border-white/10 bg-black ${aspectClass}`}
                      />
                    ) : (
                      <video
                        src={source.src}
                        poster={activeFrame.imageSrc}
                        controls
                        playsInline
                        className={`w-full rounded-xl bg-black object-cover ${aspectClass}`}
                      />
                    );
                  })()
                ) : (
                  <a
                    href={PROFILE.canvaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch ${project.client} videos on Canva`}
                    className="group relative block"
                  >
                    <CinemaPlate
                      theme={activeFrame.theme}
                      aspect={activeFrame.aspect}
                      label={activeFrame.label}
                      timecode={activeFrame.timecode}
                      imageSrc={activeFrame.imageSrc}
                      imagePosition="top"
                      overlayPosition={activeFrame.theme === 'vizmu' ? 'top' : 'bottom'}
                      alt={`${project.client} — ${activeFrame.label}`}
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-[#E0AA45] group-hover:bg-[#E0AA45] group-hover:text-[#0B0B0D]">
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </a>
                )}
              </div>
            </div>

            {project.frames.length > 1 && (
              <div className="mt-4 flex w-full items-center justify-between gap-3 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() =>
                    setFrameIndex(
                      (i) => (i - 1 + project.frames.length) % project.frames.length
                    )
                  }
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-md border border-white/15 px-3 text-xs font-medium text-white/85 transition-colors hover:border-[#E0AA45] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev frame</span>
                </button>
                <span className="font-mono text-xs text-white/60 tabular-nums">
                  {frameIndex + 1} / {project.frames.length}
                </span>
                <button
                  type="button"
                  onClick={() => setFrameIndex((i) => (i + 1) % project.frames.length)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-md border border-white/15 px-3 text-xs font-medium text-white/85 transition-colors hover:border-[#E0AA45] hover:text-white"
                >
                  <span>Next frame</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            <p className="mt-3 text-center text-xs text-white/60">{activeFrame.caption}</p>
          </div>

          {/* Case Study Copy */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#E0AA45]">{project.formatLabel}</p>
              <h3
                id="project-modal-title"
                className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.client} — {project.title}
              </h3>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-white/75">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-white/90">
                    The Brief
                  </h4>
                  <p className="mt-1.5">{project.brief}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-white/90">
                    Production Approach
                  </h4>
                  <p className="mt-1.5">{project.approach}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-white/90">
                    Deliverable &amp; Outcome
                  </h4>
                  <p className="mt-1.5">{project.outcome}</p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="block text-white/45">Location</span>
                    <span className="mt-1 block font-medium text-white">{project.location}</span>
                  </div>
                  <div>
                    <span className="block text-white/45">Timeline</span>
                    <span className="mt-1 block font-mono font-medium text-white tabular-nums">
                      {project.year}
                    </span>
                  </div>
                </div>
                <div className="mt-4 text-xs">
                  <span className="block text-white/45">Scope</span>
                  <span className="mt-1 block font-medium text-white/85">
                    {project.deliverables.join('  ·  ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.canvaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#E0AA45]/50 bg-[#E0AA45]/10 px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#E0AA45] transition-colors hover:bg-[#E0AA45] hover:text-[#0B0B0D]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Watch on Canva</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#E0AA45] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#0B0B0D] transition-colors hover:bg-[#ebb95d]"
              >
                <span>Discuss a similar project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Project Navigation */}
        <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-5 py-3 sm:px-7">
          <button
            type="button"
            onClick={() => onNavigate('prev')}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-[#E0AA45]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous project</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-xs font-semibold text-white/75 transition-colors hover:text-[#E0AA45]"
          >
            <span>Next project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
