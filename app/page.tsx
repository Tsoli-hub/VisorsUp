"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  Flame,
  Headphones,
  Lock,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { LISTENING_PATHS, PLACEHOLDER_EPISODES } from "@/data/episodes";

const POLL_OPTIONS = [
  "Buying a Used Bike Without Getting Burned",
  "Track Day Prep: Gear, Tires & Costs",
  "Winter Storage & Spring Tune-Up Checklist",
];

/** Reusable 1px black-to-purple gradient border wrapper */
function GradientFrame({
  children,
  active = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl p-px transition-all duration-300 ${
        active
          ? "bg-linear-to-br from-zinc-950 via-zinc-800 to-purple-600 shadow-sm"
          : "bg-linear-to-br from-zinc-900/20 via-zinc-400/25 to-purple-600/40 hover:from-zinc-950 hover:via-zinc-800 hover:to-purple-600"
      } ${className}`}
    >
      <div className="h-full w-full rounded-[15px] bg-white">{children}</div>
    </div>
  );
}

export default function HomePage() {
  const [selectedPath, setSelectedPath] = useState(LISTENING_PATHS[0].id);
  const [votedOption, setVotedOption] = useState<string | null>(null);

  const visibleEpisodes = PLACEHOLDER_EPISODES.filter(
    (ep) => ep.pathId === selectedPath
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 pb-28 selection:bg-purple-100 selection:text-purple-950">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-zinc-950 to-purple-700 text-white">
              <Headphones className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              VISORS<span className="text-purple-700">UP</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 sm:flex">
              <Flame className="h-3.5 w-3.5 text-purple-600" />
              <span>0-Week Streak</span>
            </div>

            <Link
              href="/waitlist"
              className="rounded-full bg-linear-to-r from-zinc-950 via-zinc-900 to-purple-700 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            >
              Join Waitlist
            </Link>
          </div>
        </div>
        {/* 1px Black-to-Purple Hairline Divider */}
        <div className="h-px w-full bg-linear-to-r from-zinc-950 via-purple-600/70 to-zinc-200" />
      </header>

      <main className="mx-auto max-w-5xl px-6 pt-14">
        {/* Hero Section */}
        <section className="mb-14 max-w-2xl">
          <div className="mb-5 inline-block rounded-full bg-linear-to-r from-zinc-950 to-purple-600 p-px">
            <div className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-zinc-800">
              SEASON 1 • DROPPING SOON
            </div>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">
            Structured motorcycle audio for{" "}
            <span className="bg-linear-to-r from-zinc-950 via-purple-800 to-purple-600 bg-clip-text text-transparent">
              smarter garage builds.
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
            No rambling 3-hour podcasts. Follow guided listening paths covering
            maintenance, gear, and track fundamentals—and track your progress
            episode by episode.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/waitlist"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              <Bell className="h-4 w-4 text-purple-400" />
              Get Notified for Ep. 01
            </Link>
            <a
              href="#paths"
              className="rounded-xl bg-linear-to-r from-zinc-950 to-purple-600 p-px"
            >
              <span className="block rounded-[11px] bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50">
                Preview Listening Paths
              </span>
            </a>
          </div>
        </section>

        {/* Listening Paths Section */}
        <section id="paths" className="mb-14">
          <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-zinc-950">
                Guided Listening Paths
              </h2>
              <p className="text-sm text-zinc-500">
                Choose a track to preview the upcoming Season 1 lineup.
              </p>
            </div>

            {/* Path Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {LISTENING_PATHS.map((path) => {
                const isActive = path.id === selectedPath;
                return (
                  <button
                    key={path.id}
                    onClick={() => setSelectedPath(path.id)}
                    className={`rounded-xl p-px text-left transition ${
                      isActive
                        ? "bg-linear-to-r from-zinc-950 to-purple-600"
                        : "bg-zinc-200 hover:bg-zinc-300"
                    }`}
                  >
                    <span
                      className={`block rounded-[11px] px-4 py-2 text-xs font-semibold ${
                        isActive
                          ? "bg-white text-zinc-950"
                          : "bg-zinc-50 text-zinc-600"
                      }`}
                    >
                      {path.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Episode Cards Grid */}
          <div className="grid gap-4 md:grid-cols-2">
            {visibleEpisodes.length > 0 ? (
              visibleEpisodes.map((ep) => (
                <GradientFrame key={ep.id}>
                  <div className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider text-zinc-400 uppercase">
                          Episode {String(ep.number).padStart(2, "0")}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 text-[11px] font-semibold text-purple-800">
                          <Lock className="h-3 w-3" />
                          Coming Soon
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-zinc-950">
                        {ep.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {ep.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-4">
                      <span className="text-xs font-medium text-zinc-400">
                        {ep.duration}
                      </span>
                      <Link
                        href="/waitlist"
                        className="text-xs font-semibold text-zinc-900 underline decoration-purple-500/60 underline-offset-4 transition hover:text-purple-700"
                      >
                        Notify me when live →
                      </Link>
                    </div>
                  </div>
                </GradientFrame>
              ))
            ) : (
              <GradientFrame className="md:col-span-2">
                <div className="p-8 text-center">
                  <p className="text-sm font-medium text-zinc-600">
                    Episodes for this path are currently being outlined in the
                    garage.
                  </p>
                </div>
              </GradientFrame>
            )}
          </div>
        </section>

        {/* Interactive Pre-Launch Poll */}
        <section className="mb-10">
          <GradientFrame active>
            <div className="p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-md">
                  <span className="text-xs font-bold tracking-wider text-purple-700 uppercase">
                    Community Input
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-zinc-950">
                    Vote on Episode 03&apos;s Deep Dive
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600">
                    Help shape the first season while we finish recording in the
                    garage.
                  </p>
                </div>

                <div className="flex w-full max-w-md flex-col gap-2.5">
                  {POLL_OPTIONS.map((option) => {
                    const isSelected = votedOption === option;
                    return (
                      <button
                        key={option}
                        onClick={() => setVotedOption(option)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                          isSelected
                            ? "border-purple-600 bg-purple-50/70 text-zinc-950"
                            : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-900"
                        }`}
                      >
                        <span>{option}</span>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-700" />
                        )}
                      </button>
                    );
                  })}
                  {votedOption && (
                    <p className="text-xs font-medium text-purple-700">
                      Vote recorded! Join the waitlist to hear it first.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </GradientFrame>
        </section>
      </main>

      {/* Persistent "Coming Soon" Bottom Audio Player */}
      <div className="fixed right-0 bottom-0 left-0 z-40 bg-white/90 backdrop-blur-md">
        <div className="h-px w-full bg-linear-to-r from-zinc-950 via-purple-600 to-zinc-950" />
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-linear-to-br from-zinc-950 to-purple-700 text-xs font-bold text-white">
              01
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-950">
                Why We Started VisorsUp
              </p>
              <p className="text-xs text-zinc-500">
                Episode 01 • Audio dropping soon
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-zinc-400">
            <button disabled aria-label="Skip back" className="cursor-not-allowed p-1">
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              disabled
              aria-label="Play coming soon"
              className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-full bg-zinc-200 text-zinc-500"
            >
              <Play className="h-4 w-4 fill-current" />
            </button>
            <button disabled aria-label="Skip forward" className="cursor-not-allowed p-1">
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
