import { useEffect, useRef, useState } from "react";
import { ArrowRight, Github, Linkedin, Mail, FileDown, Sparkles, Code2, Globe2, Zap } from "lucide-react";
import { motion, useInView, animate } from "framer-motion";
import Magnetic from "./Magnetic";
import { openQuickView } from "../lib/quickView";
import { profile, stats, platforms } from "../data/profile";

const words = ["train AI models", "evaluate LLMs", "build benchmarks", "ship web apps"];

const RotatingWord = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block h-[1.22em] overflow-hidden">
      <motion.span
        key={words[i]}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 lg:left-0 leading-[1.15] text-gradient whitespace-nowrap"
      >
        {words[i]}
      </motion.span>
    </span>
  );
};

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const node = ref.current;
    const c = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: (v) => (node.textContent = Math.round(v) + suffix) });
    return () => c.stop();
  }, [inView, value, suffix]);
  return <span ref={ref}>0{suffix}</span>;
};

const fade = (d = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] },
});

const Chip = ({ icon: Icon, label, color, className }: { icon: typeof Sparkles; label: string; color: string; className: string }) => (
  <div className={`absolute animate-float ${className}`}>
    <div className="flex items-center gap-2 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl bg-surface/90 border border-white/10 backdrop-blur shadow-xl text-xs sm:text-sm whitespace-nowrap">
      <Icon size={15} className={color} /> <span className="text-white font-medium">{label}</span>
    </div>
  </div>
);

const Hero = () => (
  <section id="home" className="relative pt-28 sm:pt-36 pb-6 sm:pb-8">
    <div className="wrap relative z-10">
      <div className="grid lg:grid-cols-[1.2fr_1fr] items-center gap-14 lg:gap-16">
        <div className="text-center lg:text-left">
          <motion.div {...fade(0)} className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-7 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-600 dark:text-emerald-300 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.h1 {...fade(0.1)} className="text-[2.05rem] min-[400px]:text-[2.4rem] leading-[1.08] sm:text-6xl xl:text-[4.6rem] font-bold text-white tracking-tight mb-6">
            I help teams
            <RotatingWord />
            <span className="text-zinc-500">from anywhere.</span>
          </motion.h1>

          <motion.p {...fade(0.2)} className="text-zinc-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
            Hi, I'm <span className="text-white font-medium">{profile.name}</span>. {profile.intro}
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 mb-6">
            <Magnetic>
              <a href="#work" className="btn-primary w-full sm:w-auto">
                See my work <ArrowRight size={18} />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn-ghost w-full sm:w-auto">
                Start a project
              </a>
            </Magnetic>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="inline-flex items-center justify-center gap-2 text-zinc-400 hover:text-white text-sm px-3 py-2">
                <FileDown size={16} /> Download CV
              </a>
            )}
          </motion.div>

          <motion.button
            {...fade(0.35)}
            onClick={openQuickView}
            className="group inline-flex items-center gap-2 py-2 mb-5 text-sm text-zinc-400 hover:text-white transition-colors"
          >
            <Zap size={15} className="text-primary" />
            Read the <span className="text-white font-medium underline decoration-primary/60 underline-offset-4 group-hover:decoration-primary">60-second summary</span>
          </motion.button>

          <motion.div {...fade(0.4)} className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn">
              <Linkedin size={17} />
            </a>
            <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn">
              <Github size={17} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-btn">
              <Mail size={17} />
            </a>
            <span className="flex items-center gap-1.5 text-sm text-zinc-500 ml-1">
              <Globe2 size={14} /> {profile.location}
            </span>
          </motion.div>
        </div>

        {/* Portrait: arch frame with rotating badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[400px]"
        >
          {/* glow */}
          <div className="absolute -inset-8 sm:-inset-10 rounded-full bg-[conic-gradient(from_0deg,#F5B21B,#FF6B4A,#8B5CF6,#F5B21B)] blur-3xl opacity-40 animate-[spin_16s_linear_infinite] motion-reduce:animate-none" />

          {/* arch */}
          <div className="relative rounded-t-full rounded-b-[2.5rem] p-[2px] bg-gradient-to-b from-primary via-coral to-violet shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]">
            <div className="force-dark relative rounded-t-full rounded-b-[2.4rem] overflow-hidden bg-[#3f5f66] aspect-[4/5]">
              <img
                src="/images/portrait-2.webp"
                alt={profile.name}
                width={760}
                height={979}
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-[center_18%] scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>

          {/* rotating badge */}
          <div className="absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-10 w-[104px] h-[104px] sm:w-[128px] sm:h-[128px]">
            <div className="absolute inset-0 rounded-full bg-surface/95 border border-white/10 backdrop-blur shadow-xl" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite] motion-reduce:animate-none" aria-hidden>
              <defs>
                <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <text className="fill-zinc-300" style={{ fontSize: 8.6, fontFamily: "JetBrains Mono, monospace", textTransform: "uppercase" }}>
                <textPath href="#badge-circle" textLength="228" lengthAdjust="spacing">Open to work · AI training · Full-stack ·</textPath>
              </text>
            </svg>
            <div className="absolute inset-0 m-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-primary to-coral grid place-items-center text-onaccent">
              <ArrowRight size={20} className="-rotate-45" />
            </div>
          </div>

          <Chip icon={Sparkles} label="RLHF & LLM Eval" color="text-violet" className="-right-3 sm:-right-10 top-[16%]" />
          <Chip icon={Code2} label="React · Node · Python" color="text-primary" className="-right-2 sm:-right-6 bottom-[14%] [animation-delay:-3s]" />
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div {...fade(0.6)} className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {stats.map((s) => (
          <div key={s.label} className="card px-5 py-6 sm:px-7 sm:py-8">
            <div className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              <Counter value={s.value} suffix={s.suffix} />
            </div>
            <div className="text-zinc-500 text-xs sm:text-sm mt-2 leading-snug">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </div>

    {/* Platforms marquee */}
    <motion.div {...fade(0.8)} className="relative z-10 mt-12 sm:mt-16">
      <p className="text-center text-[11px] uppercase tracking-[0.25em] text-zinc-500 mb-6 px-5">Platforms and teams I've delivered for</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 sm:gap-16">
          {[...platforms, ...platforms].map((p, i) => (
            <span key={i} className="font-display text-xl sm:text-3xl font-semibold text-zinc-600 hover:text-white transition-colors whitespace-nowrap">
              {p}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  </section>
);

export default Hero;
