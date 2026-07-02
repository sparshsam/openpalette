"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./theme-provider";

export function Header() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const isLanding = pathname === "/";
  useEffect(() => { setMounted(true); }, []); // eslint-disable-line react-hooks/set-state-in-effect

  return (
    <>
      <header className="sticky top-0 z-50 bg-[var(--bg-base)]/95 backdrop-blur-md">
        <div className="mx-auto flex items-center justify-between max-w-7xl px-6 pr-14 h-14">
          {/* Brand — icon + OPEN/Palette stacked */}
          <Link
            href={isLanding ? "/" : "/studio"}
            className="flex items-center gap-1.5 group shrink-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/openpalette-icon-header.png"
              alt=""
              className="size-7 sm:size-8 rounded-lg shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] sm:text-[10px] font-bold tracking-[0.06em] uppercase text-[var(--text-muted)] opacity-50">
                OPEN
              </span>
              <span className="text-sm sm:text-[15px] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors -mt-0.5">
                Palette
              </span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-1" aria-label="Primary">
            {isLanding && (
              <Link
                href="/studio"
                className="rounded-full bg-[var(--accent)] text-white px-5 py-2 text-sm font-semibold hover:brightness-110 transition"
              >
                Enter Studio
              </Link>
            )}
            {!isLanding && (
              <Link
                href="/"
                className="rounded-full px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
              >
                Home
              </Link>
            )}
            <Link
              href="/about"
              className="rounded-full px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              About
            </Link>
          </nav>
        </div>
      </header>

      {/* Theme toggle — fixed top-right, flush with header */}
      <button
        onClick={toggle}
        className="fixed top-[6px] right-3 z-[60] size-11 flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
        suppressHydrationWarning
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      >
        {!mounted ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"/>
          </svg>
        ) : theme === "light" ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
          </svg>
        )}
      </button>
    </>
  );
}
