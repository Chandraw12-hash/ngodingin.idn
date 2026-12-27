"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLang } from "../../../lib/i18n";
import LanguageToggle from "../ui/LanguageToggle";

const WA_HREF =
  "https://wa.me/6282319216326?text=Halo%2C%20saya%20ingin%20konsultasi%20gratis";

function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`text-[18px] font-bold tracking-[-0.03em] ${light ? "text-white" : "text-[#033a68]"}`}>
      ngodingin<span className={light ? "text-white/75" : "text-[#0066b8]"}>.id</span>
    </span>
  );
}

export default function Navbar() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("beranda");
      const threshold = hero ? hero.offsetHeight - 80 : 10;
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const trigger = menuBtnRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !panel) return;

      const nodes = panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [open]);

  useEffect(() => {
    const fn = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const handleNavClick = useCallback(
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      setOpen(false);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
      }, 60);
    },
    []
  );

  const primaryBtn = scrolled
    ? "bg-[#033a68] text-white hover:bg-[#0066b8]"
    : "bg-white text-[#033a68] hover:bg-[#f2f7fb]";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[8px] focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-[#033a68]"
      >
        {t.a11y.skipToContent}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
          scrolled ? "border-[#d7e3f0] bg-white" : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label={t.nav.navLabel}
          className="mx-auto flex h-[72px] max-w-[1080px] items-center justify-between gap-4 px-5 md:px-8"
        >
          <a href="/" aria-label={t.nav.homeLabel} className="flex min-h-[44px] items-center gap-3">
            <Image
              src="/logo/logo.jpeg"
              alt=""
              width={32}
              height={32}
              priority
              className="h-8 w-8 rounded-[8px] object-cover"
            />
            <Brand light={!scrolled} />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {t.nav.links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`inline-flex min-h-[44px] items-center text-[15px] font-medium transition-colors ${
                    scrolled ? "text-[#033a68]/80 hover:text-[#033a68]" : "text-white/85 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <LanguageToggle tone={scrolled ? "light" : "dark"} />
            <a
              href={WA_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.nav.ctaAria}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-[8px] px-5 text-[15px] font-semibold transition-colors ${primaryBtn}`}
            >
              {t.nav.cta}
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LanguageToggle size="sm" tone={scrolled ? "light" : "dark"} />
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setOpen(true)}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-[8px] border ${
                scrolled ? "border-[#d7e3f0] text-[#033a68]" : "border-white/40 text-white"
              }`}
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-drawer"
            >
              <Menu size={20} aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[55] bg-[#0b1220]/40 transition-opacity duration-200 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.drawerLabel}
        aria-hidden={!open}
        className={`fixed inset-y-0 right-0 z-[60] flex w-[min(84vw,320px)] flex-col border-l border-[#d7e3f0] bg-white transition-[transform,visibility] duration-200 lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#d7e3f0] px-5">
          <Brand />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.nav.closeMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#d7e3f0] text-[#033a68]"
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        <nav aria-label={t.nav.drawerNavLabel} className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          {t.nav.links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={handleNavClick(href)}
              className="flex min-h-[48px] items-center rounded-[8px] px-4 text-[16px] font-medium text-[#033a68] hover:bg-[#f2f7fb]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="border-t border-[#d7e3f0] p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <a
            href={WA_HREF}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.ctaAria}
            className="flex min-h-[48px] w-full items-center justify-center rounded-[8px] bg-[#033a68] px-5 text-[16px] font-semibold text-white hover:bg-[#0066b8]"
          >
            {t.nav.cta}
          </a>
        </div>
      </div>
    </>
  );
}
