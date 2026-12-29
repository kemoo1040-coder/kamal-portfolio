import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CREATOR_POSTS, PROFILE } from '../data/portfolio';

type PlatformFilter = 'All' | 'TikTok' | 'Instagram';

export function CreatorSection() {
  const [platform, setPlatform] = useState<PlatformFilter>('All');

  const visiblePosts =
    platform === 'All'
      ? CREATOR_POSTS
      : CREATOR_POSTS.filter((p) => p.platform === platform);

  return (
    <section id="creator" className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8">
      <div className="overflow-hidden rounded-3xl bg-[#0B0B0D] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex items-start gap-4 sm:items-center sm:gap-5">
            <img
              src={PROFILE.heroPortraitUrl}
              alt="Kamal Mohamed creator profile"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-16 w-16 shrink-0 rounded-2xl border border-white/15 bg-[#EAEAE6] object-cover object-top pt-1 sm:h-20 sm:w-20"
            />
            <div>
              <p className="text-sm font-medium text-[#E0AA45]">
                Personal brand · {PROFILE.handle}
              </p>
              <h2 className="font-display mt-1.5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Creating content, not just editing it.
              </h2>
            </div>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65 sm:text-[0.95rem]">
            Practical tutorials covering DaVinci Resolve workflows, VFX, sound design, and iPhone filmmaking — building an organic audience that turns directly into inbound client work.
          </p>
        </div>

        {/* Audience Snapshot Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-y border-white/10 py-6 sm:grid-cols-3">
          <div>
            <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
              190K+
            </div>
            <div className="mt-1 text-xs text-white/60">
              TikTok views across 15 published videos
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
              2,537
            </div>
            <div className="mt-1 text-xs text-white/60">TikTok followers · 1,664 saves on pinned intro</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-white tabular-nums sm:text-3xl">
              668
            </div>
            <div className="mt-1 text-xs text-white/60">
              Instagram followers · 374 comments on top reel
            </div>
          </div>
        </div>

        {/* Platform Filter */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 rounded-lg bg-white/6 p-1">
            {(['All', 'TikTok', 'Instagram'] as PlatformFilter[]).map((tab) => {
              const active = platform === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setPlatform(tab)}
                  className={`min-h-9 shrink-0 cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#E0AA45] text-[#0B0B0D]'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <a
            href={PROFILE.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-[#E0AA45]"
          >
            <span>Follow {PROFILE.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Post Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#141418] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E0AA45]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0AA45]"
            >
              <div className="flex items-center justify-between text-xs text-white/55">
                <span>
                  {post.platform}
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  {post.dateLabel}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-white/45 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E0AA45]"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-bold tracking-tight text-white tabular-nums">
                  {post.metricDisplay}
                </span>
                <span className="text-xs font-medium text-white/60">{post.metricUnit}</span>
              </div>

              {post.secondaryMetric ? (
                <div className="mt-1 font-mono text-[11px] text-[#E0AA45] tabular-nums">
                  {post.secondaryMetric}
                </div>
              ) : (
                <div className="mt-1 h-[16px]" aria-hidden="true" />
              )}

              {/* Subtle proportional performance bar */}
              <div
                className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10"
                aria-hidden="true"
              >
                <div
                  className="h-full rounded-full bg-[#E0AA45]"
                  style={{ width: `${post.barPercent}%` }}
                />
              </div>

              <h3 className="font-display mt-4 text-base font-semibold tracking-tight text-white">
                {post.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                {post.description}
              </p>

              <div className="mt-auto pt-5 text-xs font-semibold text-white/80 transition-colors group-hover:text-[#E0AA45]">
                Watch on {post.platform}
              </div>
            </a>
          ))}
        </div>

        <p className="mt-7 text-xs text-white/45">
          Performance snapshots reflect published post insights recorded on Kamal’s portfolio and CV; live counts continue to update on TikTok and Instagram.
        </p>
      </div>
    </section>
  );
}
