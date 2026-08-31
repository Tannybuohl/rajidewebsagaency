"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { CalButton } from "@/components/ui";
import { CAL_LINK } from "@/lib/site";

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Studio", href: "/#studio" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const handleSectionDetection = () => {
      const ids = navItems.map((item) => item.href.replace("/#", ""));
      const scrollPosition = window.scrollY + 120;
      for (const id of [...ids].reverse()) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(`#${id}`);
          return;
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", handleSectionDetection, { passive: true });
    return () => window.removeEventListener("scroll", handleSectionDetection);
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (!onHome) return;
    const element = document.getElementById(href.replace("/#", ""));
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
          isScrolled
            ? "border-b border-line/80 bg-studio/80 backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 pt-[env(safe-area-inset-top)] sm:h-20 sm:px-8 lg:px-16">
          <Link href="/" className="relative z-10 flex min-w-0 items-center gap-2.5 sm:gap-3">
            <img
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="h-7 w-7 shrink-0 object-contain sm:h-8 sm:w-8"
            />
            <span className="truncate font-display text-[13px] font-semibold tracking-[0.12em] text-ink uppercase sm:text-sm sm:tracking-[0.14em]">
              Raji Dewebs
            </span>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => {
                    if (!onHome) return;
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={cn(
                    "font-display text-sm font-medium tracking-wide transition-colors",
                    activeSection === item.href.replace("/", "")
                      ? "text-ink"
                      : "text-mute hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <CalButton calLink={CAL_LINK} variant="navbar">
              Start a Project ↗
            </CalButton>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-10 -mr-1 flex h-11 shrink-0 items-center px-1 font-mono text-[11px] tracking-[0.18em] text-ink uppercase lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-studio lg:hidden"
          >
            <nav className="flex h-full flex-col justify-between px-5 pt-28 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-8">
              <ul className="space-y-5 sm:space-y-6">
                {navItems.map((item, i) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        if (!onHome) {
                          setIsOpen(false);
                          return;
                        }
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className="flex min-h-12 w-full items-baseline gap-4 text-left"
                    >
                      <span className="font-mono text-[11px] text-mute">
                        0{i + 1}
                      </span>
                      <span className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                        {item.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <CalButton calLink={CAL_LINK} variant="primary" className="w-full">
                Start a Project ↗
              </CalButton>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
