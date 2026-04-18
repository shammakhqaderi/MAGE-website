"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { navItems, site } from "@/lib/content";
import { Container } from "./Container";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 18);
  });

  return (
    <motion.header
      className="sticky top-0 z-50 border-b"
      animate={{
        backgroundColor: scrolled ? "rgba(248,250,252,0.92)" : "rgba(248,250,252,0.78)",
        borderColor: scrolled ? "rgba(148,163,184,0.40)" : "rgba(148,163,184,0.22)",
        backdropFilter: scrolled ? "blur(18px)" : "blur(8px)"
      }}
      transition={{ duration: 0.22 }}
    >
      <Container className="flex min-h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="MAGE home">
          <span className="relative block h-12 w-24 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
            <Image
              src={site.logo}
              alt={site.title}
              fill
              sizes="96px"
              className="object-contain"
              unoptimized
            />
          </span>
          <span className="hidden max-w-72 sm:block">
            <span className="block text-lg font-black leading-6 tracking-[0.12em] text-slate-800">
              {site.name}
            </span>
            <span className="block text-xs leading-5 text-slate-500">{site.legalName}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-emerald-50 hover:text-[#166534]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href={`mailto:${site.email}`}
          className="hidden rounded-md border border-[#166534] bg-[#166534] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#14532d] lg:inline-flex"
        >
          Email MAGE
        </a>

        <button
          type="button"
          className="relative z-50 flex min-h-11 items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-sm lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-slate-200 bg-[#F8FAFC]/96 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl lg:hidden"
          >
            <Container className="py-4">
              <nav className="grid gap-2" aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.025 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md border border-slate-200 bg-white px-4 py-4 text-sm font-bold text-slate-700"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 block rounded-md bg-[#166534] px-4 py-4 text-center text-sm font-black text-white"
              >
                {site.email}
              </a>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
