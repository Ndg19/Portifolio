import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Mail, Linkedin, Github, FileDown, Copy, Check, Zap } from "lucide-react";
import { profile } from "../data/profile";
import { QUICK_VIEW_EVENT } from "../lib/quickView";


const facts: [string, string][] = [
  ["Role", "Senior Full-Stack Engineer & AI Training Specialist"],
  ["Experience", "7+ years in software, AI training since 2024"],
  ["AI training", "Agent benchmarks, RLHF ranking, SFT data, rubric grading, paper reproduction"],
  ["Core stack", "React, TypeScript, Node.js, Python, PostgreSQL, Docker"],
  ["ML tooling", "PyTorch, Hugging Face, pandas, Jupyter"],
  ["Mobile", "React Native, Expo and Flutter"],
  ["Work model", "Remote contract or long-term, async-first, flexible hours"],
  ["Languages", "English (C1/C2), Amharic"],
];

const QuickView = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(QUICK_VIEW_EVENT, show);
    return () => window.removeEventListener(QUICK_VIEW_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] bg-black/60 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-6"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="60-second summary"
            className="relative w-full max-w-xl max-h-[92dvh] overflow-y-auto no-scrollbar rounded-t-3xl sm:rounded-3xl bg-surface border border-white/10 shadow-2xl"
          >
            <div className="h-1.5 bg-gradient-to-r from-primary via-coral to-violet" />
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-4 right-4 grid place-items-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-white hover:bg-white hover:text-black transition-colors"
            >
              <X size={16} />
            </button>

            <div className="p-6 sm:p-8">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-primary">
                <Zap size={13} /> 60-second summary
              </span>
              <div className="flex items-center gap-4 mt-4">
                <img src="/images/portrait-2.webp" alt="" width={56} height={56} className="w-14 h-14 rounded-2xl object-cover object-top" />
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">{profile.name}</h2>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {profile.availability}
                  </p>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {facts.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[110px_1fr] sm:grid-cols-[130px_1fr] gap-3 py-3">
                    <dt className="text-xs font-mono uppercase tracking-wider text-zinc-500 pt-0.5">{k}</dt>
                    <dd className="text-sm text-zinc-200 leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6">
                <a href={`mailto:${profile.email}`} className="col-span-2 btn-primary !py-3 text-sm">
                  <Mail size={16} /> Email me
                </a>
                <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-3 !px-3 text-sm">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-3 !px-3 text-sm">
                  <Github size={16} /> GitHub
                </a>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 mt-4 text-sm">
                <button onClick={copy} className="inline-flex items-center gap-2 text-zinc-400 hover:text-white">
                  {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : profile.email}
                </button>
                {profile.cvUrl && (
                  <a href={profile.cvUrl} download className="inline-flex items-center gap-2 text-zinc-400 hover:text-white">
                    <FileDown size={15} /> Download CV
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default QuickView;
