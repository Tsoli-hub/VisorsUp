import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  ClerkProvider,
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VisorsUp",
  description: "VisorsUp — Motorcycle podcast and community.",
};

const SOCIAL_LINKS = [
  { name: "YouTube", href: "https://youtube.com/@visorsup" },
  { name: "Instagram", href: "https://instagram.com/visorsupshow" },
  { name: "TikTok", href: "https://tiktok.com/@visorsupshow" },
  { name: "X", href: "https://x.com/visorsupshow" },
  { name: "Facebook", href: "https://facebook.com/visorsup" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <header className="sticky top-0 z-50 border-b border-purple-900/40 bg-black/95 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/VisorsUpLogoTransparent.png"
                  alt="VisorsUp"
                  width={120}
                  height={48}
                  className="h-12 w-auto"
                  priority
                />
              </Link>

              <div className="flex items-center gap-4">
                <Link
                  href="/waitlist"
                  className="text-sm font-medium text-zinc-300 transition hover:text-purple-400"
                >
                  Join Waitlist
                </Link>

                <Suspense fallback={null}>
                  <Show when="signed-out">
                    <SignInButton>
                      <button className="text-sm font-medium text-zinc-300 transition hover:text-white">
                        Sign In
                      </button>
                    </SignInButton>
                    <SignUpButton>
                      <button className="rounded-full bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500">
                        Sign Up
                      </button>
                    </SignUpButton>
                  </Show>

                  <Show when="signed-in">
                    <UserButton />
                  </Show>
                </Suspense>
              </div>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-zinc-800 bg-black pt-10 pb-28 text-zinc-400">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row">
              <div className="flex items-center gap-3">
                <Image
                  src="/VisorsUpLogoTransparent.png"
                  alt="VisorsUp"
                  width={80}
                  height={32}
                  className="h-8 w-auto"
                />
                <span className="text-xs text-zinc-500">
                  © 2026 VisorsUp. All rights reserved.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-5 text-sm">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-purple-400"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </footer>
        </ClerkProvider>
      </body>
    </html>
  );
}
