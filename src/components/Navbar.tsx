import { useState, useEffect } from "react";
import { ArrowUpRight, Home, Sparkles, LayoutGrid, Send, Menu, Zap, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { openQuickView } from "../lib/quickView";
import { profile } from "../data/profile";

const navLinks = [
  { id: "about", label: "About" },
  { id: "ai", label: "AI Training" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
];

const allLinks = [{ id: "home", label: "Home" }, ...navLinks, { id: "skills", label: "Stack" }, { id: "contact", label: "Contact" }];

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

/** Desktop: floating pill navbar. Mobile: compact top bar plus an app-style bottom tab bar. */
const Navbar = ({ activeSection }: { activeSection: string }) => {
  const [sheet, setSheet] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  const go = (id: string) => {
    setSheet(false);
    scrollTo(id);
  };

  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "ai", label: "AI", icon: Sparkles },
    { id: "contact", label: "Hire", icon: Send, primary: true },
    { id: "work", label: "Work", icon: LayoutGrid },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-3 sm:top-4 z-50 px-3 sm:px-6">
        <nav
          className={`mx-auto max-w-6xl flex items-center justify-between gap-3 pl-3 sm:pl-4 pr-2 py-2 rounded-full border backdrop-blur-xl transition-all duration-500 ${
            scrolled ? "bg-surface/80 border-white/10 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.35)]" : "bg-surface/30 border-white/[0.06]"
          }`}
          aria-label="Main"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            className="flex items-center gap-2.5 font-display font-bold text-white shrink-0"
          >
            <img src="/favicon.svg" alt="" width={32} height={32} className="w-8 h-8" />
            <span className="tracking-tight">{profile.shortName}</span>
          </a>

          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className={`relative px-4 py-2 text-sm rounded-full transition-colors ${activeSection === l.id ? "text-white" : "text-zinc-400 hover:text-white"}`}
              >
                {activeSection === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: "spring", stiffness: 400, damping: 35 }} />
                )}
                <span className="relative">{l.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={openQuickView}
              className="inline-flex items-center gap-1.5 h-10 px-3 xl:px-4 rounded-full border border-white/10 bg-white/[0.04] text-white text-sm hover:border-white/30 transition-colors"
              aria-label="Open 60-second summary"
              title="60-second summary"
            >
              <Zap size={15} className="text-primary" />
              <span className="hidden xl:inline">60s summary</span>
            </button>
            <ThemeToggle />
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go("contact");
              }}
              className="hidden lg:inline-flex items-center gap-1 h-10 text-sm font-semibold text-black bg-white hover:opacity-90 rounded-full px-4 transition-opacity"
            >
              Hire me <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Mobile"
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="mx-auto max-w-md grid grid-cols-5 items-end gap-1 px-2 py-1.5 rounded-[1.6rem] bg-surface/85 backdrop-blur-xl border border-white/10 shadow-[0_-8px_40px_-12px_rgba(0,0,0,0.45)]">
          {tabs.map((t) => {
            const active = activeSection === t.id;
            if (t.primary) {
              return (
                <button key={t.id} onClick={() => go(t.id)} className="flex flex-col items-center gap-1 -mt-5" aria-label="Hire me">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-coral text-onaccent shadow-[0_10px_24px_-6px_rgba(255,107,74,0.7)]">
                    <t.icon size={20} />
                  </span>
                  <span className="text-[10px] font-medium text-white">{t.label}</span>
                </button>
              );
            }
            return (
              <button
                key={t.id}
                onClick={() => go(t.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center gap-1 py-1.5 rounded-xl transition-colors ${active ? "text-white" : "text-zinc-500"}`}
              >
                {active && <motion.span layoutId="tab-dot" className="absolute -top-0.5 w-5 h-1 rounded-full bg-gradient-to-r from-primary to-coral" />}
                <t.icon size={20} />
                <span className="text-[10px] font-medium">{t.label}</span>
              </button>
            );
          })}
          <button onClick={() => setSheet(true)} className="flex flex-col items-center gap-1 py-1.5 text-zinc-500" aria-label="All sections" aria-expanded={sheet}>
            <Menu size={20} />
            <span className="text-[10px] font-medium">More</span>
          </button>
        </div>
      </nav>

      {/* Mobile "More" sheet */}
      <AnimatePresence>
        {sheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end"
            onClick={() => setSheet(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full rounded-t-[2rem] bg-surface border-t border-white/10 p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            >
              <div className="mx-auto w-10 h-1.5 rounded-full bg-white/20 mb-4" />
              <div className="flex items-center justify-between px-2 mb-2">
                <p className="font-display font-bold text-white text-lg">Sections</p>
                <button onClick={() => setSheet(false)} aria-label="Close" className="grid place-items-center w-9 h-9 rounded-full bg-white/[0.06] text-white">
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {allLinks.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => go(l.id)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-left text-sm border ${
                      activeSection === l.id ? "bg-white/[0.08] border-white/15 text-white" : "border-white/[0.06] text-zinc-400"
                    }`}
                  >
                    {l.label}
                    <ArrowUpRight size={14} className="opacity-50" />
                  </button>
                ))}
              </div>
              <button
                onClick={() => {
                  setSheet(false);
                  openQuickView();
                }}
                className="btn-primary w-full mt-3 !py-3.5"
              >
                <Zap size={16} /> 60-second summary
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
