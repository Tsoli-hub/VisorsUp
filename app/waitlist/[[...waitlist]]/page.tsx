import Link from "next/link";
import { Waitlist } from "@clerk/nextjs";
import { ArrowLeft, Headphones } from "lucide-react";

export default function WaitlistPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 py-12 text-zinc-950">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-xs font-semibold text-zinc-500 transition hover:text-zinc-950"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to VisorsUp
      </Link>

      <div className="mb-6 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-zinc-950 to-purple-700 text-white">
          <Headphones className="h-4 w-4" />
        </div>
        <span className="text-lg font-bold tracking-tight">
          VISORS<span className="text-purple-700">UP</span>
        </span>
      </div>

      {/* 1px Black-to-Purple Gradient Frame */}
      <div className="rounded-2xl bg-linear-to-br from-zinc-950 via-zinc-800 to-purple-600 p-px shadow-sm">
        <div className="rounded-[15px] bg-white p-2">
          <Waitlist />
        </div>
      </div>
    </div>
  );
}
