"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/lib/use-auth";
import { BrandMark } from "@/components/site/BrandMark";
import { SITE } from "@/lib/site-config";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/fleet", label: "Fleet" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar({ solid = false }: { solid?: boolean }) {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const { user, roles, signOut } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pages without a dark hero (e.g. portals) need the light/solid nav from the top.
  const onLight = solid || isScrolled;

  const portalLink = roles.includes("admin")
    ? { href: "/admin", label: "Admin" }
    : roles.includes("driver")
    ? { href: "/driver", label: "Driver" }
    : { href: "/dashboard", label: "My Bookings" };

  const showBanner = !bannerDismissed && !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-500 ${
        onLight ? "border-b border-border bg-background/90 shadow-sm backdrop-blur-md" : ""
      }`}
    >
      {/* App Coming Soon Banner */}
      <div
        className={`relative overflow-hidden bg-[#0d0d0e] px-8 text-center transition-all duration-500 ease-in-out ${
          showBanner
            ? "max-h-16 py-2.5 opacity-100 translate-y-0"
            : "max-h-0 py-0 opacity-0 pointer-events-none -translate-y-full"
        }`}
      >
        {/* Shimmer sweep */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full animate-[shimmer_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent"
        />
        <div className="relative flex items-center justify-center gap-2.5">
          {/* Blinking dot */}
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c9a76a] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c9a76a]" />
          </span>

          {/* Text */}
          <span
            className="bg-gradient-to-r from-[#e7d3a8] via-[#c9a76a] to-[#e7d3a8] bg-clip-text text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-transparent sm:text-[0.7rem] sm:tracking-[0.18em]"
          >
            <span className="sm:hidden">App Coming Soon</span>
            <span className="hidden sm:inline">Coming Soon — Mobile App</span>
          </span>

          {/* Mobile compact platform pills with icons and text */}
          <div className="flex items-center gap-1 sm:hidden">
            <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[0.55rem] font-medium uppercase tracking-wider text-white/70">
              <svg className="h-2.5 w-2.5 fill-white/70" viewBox="0 0 24 24" aria-hidden><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              iOS
            </span>
            <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[0.55rem] font-medium uppercase tracking-wider text-white/70">
              <svg className="h-2.5 w-2.5 fill-white/70" viewBox="0 0 24 24" aria-hidden><path d="M17.523 15.341A4.88 4.88 0 0 0 19.5 11.5a4.88 4.88 0 0 0-1.977-3.841L18.88 5.3a.5.5 0 0 0-.86-.5l-1.4 2.42A8.93 8.93 0 0 0 12 6.5c-1.41 0-2.74.33-3.92.92L6.68 4.8a.5.5 0 0 0-.86.5l1.357 2.359A4.88 4.88 0 0 0 4.5 11.5c0 1.52.7 2.88 1.797 3.79L4.5 19.5h15l-1.977-4.159zM9.5 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>
              Android
            </span>
          </div>

          {/* Divider */}
          <span className="hidden h-3.5 w-px bg-white/20 sm:block" aria-hidden />

          {/* Platform pills */}
          <div className="hidden items-center gap-1.5 sm:flex">
            {/* iOS */}
            <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-wider text-white/70">
              <svg className="h-3 w-3 fill-white/70" viewBox="0 0 24 24" aria-hidden><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              iOS
            </span>
            {/* Android */}
            <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[0.6rem] font-medium uppercase tracking-wider text-white/70">
              <svg className="h-3 w-3 fill-white/70" viewBox="0 0 24 24" aria-hidden><path d="M17.523 15.341A4.88 4.88 0 0 0 19.5 11.5a4.88 4.88 0 0 0-1.977-3.841L18.88 5.3a.5.5 0 0 0-.86-.5l-1.4 2.42A8.93 8.93 0 0 0 12 6.5c-1.41 0-2.74.33-3.92.92L6.68 4.8a.5.5 0 0 0-.86.5l1.357 2.359A4.88 4.88 0 0 0 4.5 11.5c0 1.52.7 2.88 1.797 3.79L4.5 19.5h15l-1.977-4.159zM9.5 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm5 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>
              Android
            </span>
          </div>
        </div>

        {/* Close / Dismiss button */}
        <button
          onClick={() => setBannerDismissed(true)}
          className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white transition-colors"
          aria-label="Close banner"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500 ${
          isScrolled ? "py-3" : "py-5"
        }`}
      >
        {/* Wordmark — "Limousine Services" drops below sm so the mark stays
            readable on a phone without losing the full name on desktop. */}
        <Link
          href="/"
          aria-label={`${SITE.fullName} — home`}
          className={`text-2xl transition-colors duration-500 ${
            onLight ? "text-foreground" : "text-white drop-shadow-sm"
          }`}
        >
          <BrandMark full subClassName="hidden text-base sm:inline" />
        </Link>

        {/* Floating pill nav */}
        <nav
          className={`hidden items-center gap-0.5 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-500 lg:flex ${
            onLight
              ? "border-transparent bg-transparent shadow-none"
              : "border-white/20 bg-white/10 shadow-lg"
          }`}
        >
          {NAV.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                  onLight
                    ? isActive
                      ? "bg-black/[0.07] text-foreground"
                      : "text-ink-muted hover:bg-black/[0.04] hover:text-foreground"
                    : isActive
                    ? "bg-white/20 text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/become-chauffeur"
            className={`text-sm transition-colors duration-500 ${
              onLight ? "text-ink-muted hover:text-foreground" : "text-white/70 hover:text-white"
            }`}
          >
            Drive with us
          </Link>
          {user ? (
            <>
              <Link
                href={portalLink.href}
                className={`text-sm transition-colors duration-500 ${
                  onLight ? "text-ink-muted hover:text-foreground" : "text-white/70 hover:text-white"
                }`}
              >
                {portalLink.label}
              </Link>
              <button
                onClick={signOut}
                className={`cursor-pointer text-sm transition-colors duration-500 ${
                  onLight ? "text-ink-muted hover:text-foreground" : "text-white/70 hover:text-white"
                }`}
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/auth"
              className={`text-sm transition-colors duration-500 ${
                onLight ? "text-ink-muted hover:text-foreground" : "text-white/70 hover:text-white"
              }`}
            >
              Sign in
            </Link>
          )}
          <Link
            href="/book"
            className={`rounded-sm px-5 py-2 text-sm font-medium shadow-sm transition-all duration-500 ${
              onLight
                ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                : "bg-white text-black hover:bg-white/90"
            }`}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center lg:hidden">
          <button
            className={`-mr-2 flex h-11 w-11 items-center justify-center transition-colors duration-500 ${onLight ? "text-foreground" : "text-white"}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className={`mx-4 mt-1 overflow-hidden rounded-2xl border shadow-xl backdrop-blur-2xl lg:hidden ${
            onLight
              ? "border-black/[0.07] bg-white/90"
              : "border-white/15 bg-black/60"
          }`}
        >
          <div className="flex flex-col gap-1 p-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm transition-colors ${
                  onLight
                    ? "text-ink-muted hover:bg-black/[0.04] hover:text-foreground"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className={`my-2 h-px ${onLight ? "bg-border" : "bg-white/10"}`} />
            <Link
              href="/become-chauffeur"
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-2.5 text-sm transition-colors ${
                onLight
                  ? "text-ink-muted hover:bg-black/[0.04] hover:text-foreground"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              Drive with us
            </Link>
            {user ? (
              <>
                <Link
                  href={portalLink.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm transition-colors ${
                    onLight
                      ? "text-ink-muted hover:bg-black/[0.04] hover:text-foreground"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {portalLink.label}
                </Link>
                <button
                  onClick={() => { signOut(); setOpen(false); }}
                  className={`cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${
                    onLight
                      ? "text-ink-muted hover:bg-black/[0.04] hover:text-foreground"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                href="/auth"
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-2.5 text-sm transition-colors ${
                  onLight
                    ? "text-ink-muted hover:bg-black/[0.04] hover:text-foreground"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                Sign in
              </Link>
            )}
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm bg-primary px-5 py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
