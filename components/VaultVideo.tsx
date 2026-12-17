
"use client";

import { useEffect, useState } from "react";
import {
  Play,
  ArrowUpRight,
  X,
  Video,
  LockKeyhole,
  ChevronDown,
} from "lucide-react";

const VIDEOS = [
  {
    title: "How GoalSense Works",
    videoId: "k6iq8jSsHG8",
    number: "01",
    category: "Getting Started",
    available: true,
  },
  {
    title: "How to Find Your Premium Slip",
    videoId: "Zr9ZaXMeAK4",
    number: "02",
    category: "Premium Membership",
    available: true,
  },
  {
    title: "Platform Overview",
    videoId: "",
    number: "03",
    category: "Getting Started",
    available: false,
  },
  {
    title: "Understanding GoalSense Features",
    videoId: "",
    number: "04",
    category: "Platform Features",
    available: false,
  },
  {
    title: "Exploring Football Insights",
    videoId: "",
    number: "05",
    category: "Football Insights",
    available: false,
  },
];

export default function VaultVideo() {
  const [selectedVideo, setSelectedVideo] =
    useState<(typeof VIDEOS)[number] | null>(null);

  const [showAll, setShowAll] = useState(false);

  const [imageErrors, setImageErrors] = useState<string[]>([]);

  const availableVideos = VIDEOS.filter(
    (video) =>
      video.available &&
      video.videoId &&
      video.videoId !== "PASTE_NEW_VIDEO_ID"
  );

  const displayedVideos = showAll
    ? VIDEOS
    : VIDEOS.filter((video) => availableVideos.includes(video));

  useEffect(() => {
    if (!selectedVideo) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedVideo(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedVideo]);

  const getThumbnail = (videoId: string) =>
    `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <section
      id="goalsense-video-vault"
      className="relative scroll-mt-24"
    >
      {/* Compact Heading */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2">
            <Video size={14} className="text-emerald-400" />

            <span className="text-[9px] font-bold uppercase tracking-[0.17em] text-emerald-400">
              Video Library
            </span>
          </div>

          <h2 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
            GoalSense Video Guides
          </h2>

          <p className="mt-0.5 text-[11px] text-gray-500">
            Quick tutorials to help you get started.
          </p>
        </div>

        <span className="shrink-0 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[9px] font-bold text-gray-400">
          {availableVideos.length} AVAILABLE
        </span>
      </div>

      {/* Compact Video Grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {displayedVideos.map((video) => {
          const hasThumbnail =
            video.available &&
            video.videoId &&
            video.videoId !== "PASTE_NEW_VIDEO_ID";

          const imageFailed = imageErrors.includes(video.number);

          return (
            <button
              key={video.number}
              type="button"
              onClick={() => setSelectedVideo(video)}
              aria-label={`${
                video.available ? "Watch" : "View"
              } ${video.title}`}
              className="group min-w-0 overflow-hidden rounded-xl border border-white/[0.07] bg-[#0b1219] text-left transition-all duration-200 hover:border-emerald-400/30 hover:bg-[#101c24]"
            >
              {/* Smaller Thumbnail */}
              <div className="relative aspect-video overflow-hidden bg-[#080e13]">
                {hasThumbnail && !imageFailed ? (
                  <img
                    src={getThumbnail(video.videoId)}
                    alt={video.title}
                    loading="lazy"
                    onError={() =>
                      setImageErrors((prev) =>
                        prev.includes(video.number)
                          ? prev
                          : [...prev, video.number]
                      )
                    }
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0c241e] via-[#0b1219] to-[#080e13]">
                    {video.available ? (
                      <Video
                        size={24}
                        className="text-emerald-400/50"
                      />
                    ) : (
                      <LockKeyhole
                        size={22}
                        className="text-emerald-400/40"
                      />
                    )}
                  </div>
                )}

                {/* Play Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/40">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition group-hover:scale-110 group-hover:border-emerald-400 group-hover:bg-emerald-500">
                    {video.available ? (
                      <Play size={15} fill="currentColor" />
                    ) : (
                      <LockKeyhole size={14} />
                    )}
                  </span>
                </div>

                {/* Guide Number */}
                <span className="absolute left-2 top-2 rounded bg-black/75 px-1.5 py-1 text-[8px] font-bold text-white">
                  {video.number}
                </span>

                {/* Status */}
                <span
                  className={`absolute right-2 top-2 rounded px-1.5 py-1 text-[8px] font-bold ${
                    video.available
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-black/75 text-gray-400"
                  }`}
                >
                  {video.available ? "AVAILABLE" : "SOON"}
                </span>
              </div>

              {/* Compact Card Details */}
              <div className="flex min-h-[58px] items-center justify-between gap-1.5 px-2.5 py-2">
                <div className="min-w-0">
                  <span className="mb-0.5 block truncate text-[8px] font-bold uppercase tracking-wider text-emerald-400/80">
                    {video.category}
                  </span>

                  <span className="block text-[10px] font-bold leading-snug text-gray-200 transition-colors group-hover:text-emerald-300 sm:text-xs">
                    {video.title}
                  </span>
                </div>

                <ArrowUpRight
                  size={14}
                  className="shrink-0 text-gray-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400"
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* View All */}
      <button
        type="button"
        onClick={() => setShowAll((prev) => !prev)}
        aria-expanded={showAll}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] py-2.5 text-[10px] font-bold text-gray-400 transition hover:border-emerald-400/25 hover:bg-emerald-400/[0.04] hover:text-emerald-400"
      >
        {showAll ? "Show Less" : "View All Guides"}

        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            showAll ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-3 py-5 backdrop-blur-sm"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            className="relative w-full max-w-3xl overflow-hidden rounded-xl border border-emerald-500/20 bg-[#0b1219] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
              <div className="min-w-0">
                <span className="text-[9px] font-bold tracking-[0.18em] text-emerald-400">
                  GOALSENSE VIDEO VAULT
                </span>

                <h3
                  id="video-modal-title"
                  className="mt-1 truncate text-sm font-bold text-white"
                >
                  {selectedVideo.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                aria-label="Close video"
                className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-emerald-400/30 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>

            {/* Player / Coming Soon */}
            {selectedVideo.available &&
            selectedVideo.videoId &&
            selectedVideo.videoId !== "PASTE_NEW_VIDEO_ID" ? (
              <div className="relative aspect-video bg-black">
                <iframe
                  key={selectedVideo.videoId}
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex min-h-[220px] flex-col items-center justify-center px-5 py-10 text-center">
                <LockKeyhole
                  size={27}
                  className="text-emerald-400"
                />

                <h3 className="mt-4 text-base font-bold text-white">
                  Coming Soon
                </h3>

                <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-500">
                  This video guide is currently being prepared.
                  Check back soon for more GoalSense tutorials.
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="mt-5 rounded-lg border border-white/10 px-5 py-2 text-xs font-semibold text-gray-300 transition hover:border-emerald-400/30 hover:text-emerald-400"
                >
                  Close
                </button>
              </div>
            )}

            {/* Modal Footer */}
            {selectedVideo.available &&
              selectedVideo.videoId &&
              selectedVideo.videoId !== "PASTE_NEW_VIDEO_ID" && (
                <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] px-4 py-3">
                  <span className="text-[10px] text-gray-500">
                    GoalSense Learning Centre
                  </span>

                  <span className="text-[10px] font-semibold text-emerald-400">
                    GUIDE {selectedVideo.number}
                  </span>
                </div>
              )}
          </div>
        </div>
      )}
    </section>
  );
}
