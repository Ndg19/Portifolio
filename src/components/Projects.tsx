import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ExternalLink, X, Target, Wrench, Trophy, Lock, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { ProjectCover } from "./Covers";
import { projects, type Project } from "../data/profile";

const filters = ["All", "AI Training", "Full-Stack", "Frontend"] as const;

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const blocks = [
    { icon: Target, label: "The scenario", text: project.scenario.challenge, color: "text-coral" },
    { icon: Wrench, label: "What I built", text: project.scenario.solution, color: "text-primary" },
    { icon: Trophy, label: "The outcome", text: project.scenario.outcome, color: "text-emerald-500" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto no-scrollbar rounded-t-3xl sm:rounded-3xl bg-surface border border-white/10 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="force-dark absolute top-3 right-3 sm:top-4 sm:right-4 z-10 grid place-items-center w-10 h-10 rounded-full bg-black/60 backdrop-blur border border-white/15 text-white hover:bg-white hover:text-black transition-colors"
        >
          <X size={18} />
        </button>
        <ProjectCover project={project} className="aspect-[16/9] sm:aspect-[16/8]" />
        <div className="p-6 sm:p-10">
          <span className="chip">{project.category}</span>
          <h3 className="text-2xl sm:text-4xl font-bold text-white mt-4">{project.title}</h3>
          <p className="text-zinc-400 mt-2 sm:text-lg">{project.tagline}</p>

          <div className="grid gap-3 mt-7">
            {blocks.map((b) => (
              <div key={b.label} className="flex gap-4 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07]">
                <b.icon className={`${b.color} shrink-0 mt-0.5`} size={20} />
                <div>
                  <p className="text-white font-semibold mb-1">{b.label}</p>
                  <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">{b.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-7">
            {project.stack.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8">
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
                View live project <ExternalLink size={16} />
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 text-sm text-zinc-500">
                <Lock size={14} /> Client or platform work under NDA. Details shared on request.
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectCard = ({ p, onOpen }: { p: Project; onOpen: () => void }) => (
  <article className="card card-glow group/card w-[272px] sm:w-[320px] lg:w-[350px] shrink-0 p-2.5 flex flex-col hover:-translate-y-1 transition-transform duration-300">
    <button onClick={onOpen} className="block w-full text-left rounded-[1.1rem] overflow-hidden ring-1 ring-white/[0.06]" aria-label={`Open ${p.title} case study`}>
      <ProjectCover project={p} className="aspect-[16/10]" />
    </button>
    <div className="px-3 pt-4 pb-3 flex flex-col flex-1">
      <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-zinc-500">{p.category}</span>
      <h3 className="text-lg font-bold text-white mt-1 leading-snug">{p.title}</h3>
      <p className="text-zinc-400 text-sm mt-1 leading-relaxed">{p.tagline}</p>
      <div className="flex items-center gap-2 mt-auto pt-4">
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1 text-xs font-semibold text-white px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 hover:bg-white hover:text-black transition-colors"
        >
          Case study <ArrowUpRight size={13} />
        </button>
        {p.link ? (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-onaccent px-3.5 py-2 rounded-full bg-gradient-to-r from-primary to-coral hover:opacity-90 transition-opacity"
          >
            Live demo <ExternalLink size={12} />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 px-1">
            <Lock size={11} /> Under NDA
          </span>
        )}
      </div>
    </div>
  </article>
);

const SPEED = 32; // px per second while auto-playing
const GAP = 20;

/**
 * Auto-scrolling, infinitely looping strip. Pauses on hover or when a case study is open.
 * Arrows jump one card at a time; touch and trackpad scrolling also work.
 */
const Carousel = ({ items, paused, onOpen }: { items: Project[]; paused: boolean; onOpen: (p: Project) => void }) => {
  const track = useRef<HTMLDivElement>(null);
  const pos = useRef(0);
  const target = useRef<number | null>(null);
  const hovering = useRef(false);
  const holdUntil = useRef(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const loop = items.length > 2;
  const cards = loop ? [...items, ...items, ...items] : items;

  const third = () => (track.current ? track.current.scrollWidth / 3 : 0);

  // Start in the middle copy so we can wrap both ways.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    pos.current = loop ? third() : 0;
    el.scrollLeft = pos.current;
    target.current = null;
  }, [items, loop]);

  useEffect(() => {
    const el = track.current;
    if (!el || !loop) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (target.current !== null) {
        const d = target.current - pos.current;
        pos.current += d * Math.min(1, dt * 9);
        if (Math.abs(d) < 0.5) {
          pos.current = target.current;
          target.current = null;
        }
      } else if (!reduce && !hovering.current && !pausedRef.current && now > holdUntil.current) {
        pos.current += SPEED * dt;
      }
      const t = third();
      if (t > 0) {
        if (pos.current >= 2 * t) {
          pos.current -= t;
          if (target.current !== null) target.current -= t;
        } else if (pos.current < t * 0.5) {
          pos.current += t;
          if (target.current !== null) target.current += t;
        }
      }
      el.scrollLeft = pos.current;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [loop]);

  const step = useCallback((dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("article");
    const w = (card?.getBoundingClientRect().width ?? 320) + GAP;
    if (!loop) {
      el.scrollBy({ left: dir * w, behavior: "smooth" });
      return;
    }
    target.current = (target.current ?? pos.current) + dir * w;
    holdUntil.current = performance.now() + 2500;
  }, [loop]);

  // Keep our position in sync when the user swipes or uses a trackpad.
  const onScroll = () => {
    const el = track.current;
    if (!el || !loop || target.current !== null) return;
    if (Math.abs(el.scrollLeft - pos.current) > 2) {
      pos.current = el.scrollLeft;
      holdUntil.current = performance.now() + 2500;
    }
  };

  const arrow =
    "absolute top-[38%] -translate-y-1/2 z-20 grid place-items-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-surface/90 backdrop-blur border border-white/15 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all";

  return (
    <div
      className="relative"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
    >
      <div
        ref={track}
        onScroll={onScroll}
        className={`flex overflow-x-auto no-scrollbar py-3 ${loop ? "[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]" : "wrap"}`}
        style={{ gap: GAP }}
      >
        {cards.map((p, i) => (
          <div key={`${p.title}-${i}`} aria-hidden={loop && (i < items.length || i >= items.length * 2) ? true : undefined} className="flex">
            <ProjectCard p={p} onOpen={() => onOpen(p)} />
          </div>
        ))}
      </div>
      {loop && (
        <>
          <button onClick={() => step(-1)} aria-label="Previous project" className={`${arrow} left-3 sm:left-6 lg:left-10`}>
            <ChevronLeft size={22} />
          </button>
          <button onClick={() => step(1)} aria-label="Next project" className={`${arrow} right-3 sm:right-6 lg:right-10`}>
            <ChevronRight size={22} />
          </button>
        </>
      )}
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="work" className="section overflow-hidden">
      <div className="wrap flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHeader
          eyebrow="Selected work"
          title={
            <>
              Projects with a <span className="text-gradient">story.</span>
            </>
          }
          sub="Open a card for the problem, what I built and the outcome."
        />
        <div className="-mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar mb-6 lg:mb-14 shrink-0">
          <div className="inline-flex gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative whitespace-nowrap px-4 py-2 text-sm rounded-full transition-colors ${filter === f ? "text-black font-semibold" : "text-zinc-400 hover:text-white"}`}
              >
                {filter === f && <motion.span layoutId="proj-filter" className="absolute inset-0 rounded-full bg-white" />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <motion.div key={filter} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <Carousel items={visible} paused={open !== null} onOpen={setOpen} />
      </motion.div>

      {createPortal(<AnimatePresence>{open && <ProjectModal project={open} onClose={() => setOpen(null)} />}</AnimatePresence>, document.body)}
    </section>
  );
};

export default Projects;
