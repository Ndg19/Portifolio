import { motion } from "framer-motion";
import { Terminal, ThumbsUp, PenLine, ListChecks, FlaskConical, Code2, Languages, ShieldCheck, Check, Database, Scale, Cpu, Gauge, type LucideIcon } from "lucide-react";
import NeuralSphere from "./NeuralSphere";
import SectionHeader from "./SectionHeader";
import { aiExpertise, aiPipeline } from "../data/profile";

const icons: Record<string, LucideIcon> = { Terminal, ThumbsUp, PenLine, ListChecks, FlaskConical, Code2, Languages, ShieldCheck, Database, Scale, Cpu, Gauge };
const accents = ["text-primary", "text-coral", "text-violet", "text-emerald-500", "text-sky-500", "text-primary", "text-coral", "text-violet"];

/** Small RLHF comparison mock used as the section's visual anchor. */
const RlhfMock = () => (
  <div className="force-dark card !bg-[#0c0d14] p-5 sm:p-6 font-mono text-[12px] sm:text-[13px] h-full">
    <div className="flex items-center justify-between mb-4 text-zinc-500 text-[11px]">
      <span>task #2187 · pairwise preference</span>
      <span className="text-emerald-400">● live</span>
    </div>
    <p className="text-zinc-300 mb-4 font-sans text-sm leading-relaxed">
      <span className="text-zinc-500">Prompt:</span> Write a Python function that safely parses user-supplied dates.
    </p>
    <div className="grid sm:grid-cols-2 gap-3 mb-4">
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/[0.07] p-3">
        <div className="flex justify-between mb-2">
          <span className="text-emerald-300">Response A</span>
          <span className="text-emerald-300">✓ preferred</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 rounded bg-white/20 w-[90%]" />
          <div className="h-1.5 rounded bg-white/20 w-[75%]" />
          <div className="h-1.5 rounded bg-white/20 w-[82%]" />
        </div>
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex justify-between mb-2">
          <span className="text-zinc-400">Response B</span>
          <span className="text-rose-400">✗ unsafe</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 rounded bg-white/10 w-[85%]" />
          <div className="h-1.5 rounded bg-white/10 w-[60%]" />
          <div className="h-1.5 rounded bg-white/10 w-[70%]" />
        </div>
      </div>
    </div>
    <div className="space-y-2">
      {[
        ["Correctness", 5],
        ["Handles edge cases", 5],
        ["Security", 4],
        ["Clarity", 4],
      ].map(([k, v]) => (
        <div key={k as string} className="flex items-center gap-3">
          <span className="w-36 sm:w-40 text-zinc-400 text-[11px] sm:text-xs">{k}</span>
          <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(v as number) * 20}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-violet"
            />
          </div>
          <span className="text-zinc-300 text-xs w-6 text-right">{v}/5</span>
        </div>
      ))}
    </div>
    <p className="mt-4 text-[11px] sm:text-xs text-zinc-400 font-sans leading-relaxed border-t border-white/10 pt-3">
      <span className="text-primary">Rationale:</span> A validates format and timezone, rejects ambiguous input and never calls eval. B trusts raw input.
    </p>
  </div>
);

const AITraining = () => (
  <section id="ai" className="section">
    <div className="wrap">
      <div className="grid lg:grid-cols-[1.15fr_1fr] items-center gap-4 lg:gap-10 mb-6 lg:mb-4">
        <SectionHeader
          eyebrow="AI Training"
          title={
            <>
              I teach machines to <span className="text-gradient">do better work.</span>
            </>
          }
          sub="Since 2024 I've worked with AI labs and data platforms on the human side of model training: designing tasks, writing gold answers, ranking outputs and grading against rubrics."
        />
        <div className="relative h-[400px] sm:h-[460px] lg:h-[500px] -mt-4 lg:mt-0">
          <div className="absolute inset-x-[18%] top-[10%] bottom-[30%] rounded-full bg-gradient-to-br from-primary/20 via-coral/10 to-violet/25 blur-3xl pointer-events-none" />
          <NeuralSphere className="relative w-full h-full" />
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.1fr] gap-4 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <RlhfMock />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card p-7 sm:p-9 flex flex-col justify-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">Why AI teams work with me</h3>
          <ul className="space-y-3.5">
            {[
              "Engineer first: I can run, test and debug the code I'm grading, not just read it.",
              "Rubric minded: clear, consistent scores with rationales a reviewer can follow.",
              "Fast and reliable on high-volume queues without dropping quality.",
              "Bilingual Amharic and English for multilingual and low-resource language work.",
              "Comfortable with Docker, Linux, Python and research papers out of the box.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-zinc-400 leading-relaxed">
                <span className="mt-1 grid place-items-center w-5 h-5 rounded-full bg-primary/15 text-primary shrink-0">
                  <Check size={12} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6 }}
        className="card p-6 sm:p-8 mb-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">The LLM training pipeline</p>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">Where my work plugs in</h3>
          </div>
          <span className="inline-flex items-center gap-2 text-xs text-zinc-400">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-primary to-coral" /> Stages I work on
          </span>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3 relative">
          <div aria-hidden className="hidden sm:block absolute top-6 left-[10%] right-[10%] h-px bg-gradient-to-r from-primary via-coral to-violet opacity-40" />
          {aiPipeline.map((st, i) => {
            const Icon = icons[st.icon] ?? Cpu;
            return (
              <li key={st.stage} className="relative flex sm:flex-col items-start sm:items-center gap-4 sm:gap-3 sm:text-center">
                <span
                  className={`relative z-10 grid place-items-center w-12 h-12 shrink-0 rounded-2xl border ${
                    st.mine ? "bg-gradient-to-br from-primary to-coral text-onaccent border-transparent shadow-[0_8px_24px_-8px_rgba(255,107,74,0.6)]" : "bg-surface text-zinc-400 border-white/10"
                  }`}
                >
                  <Icon size={20} />
                </span>
                <div>
                  <p className="text-white font-semibold text-sm">
                    <span className="font-mono text-zinc-500 mr-1.5">{String(i + 1).padStart(2, "0")}</span>
                    {st.stage}
                  </p>
                  <p className="text-zinc-400 text-xs sm:text-[13px] leading-relaxed mt-1">{st.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {aiExpertise.map((x, i) => {
          const Icon = icons[x.icon] ?? Terminal;
          return (
            <motion.div
              key={x.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="card card-glow group p-6 flex flex-col"
            >
              <div className={`w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 grid place-items-center mb-5 ${accents[i]} group-hover:scale-110 transition-transform`}>
                <Icon size={20} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 leading-snug">{x.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-5 flex-1">{x.text}</p>
              <div className="flex flex-wrap gap-1.5">
                {x.tags.map((t) => (
                  <span key={t} className="chip !text-[10px]">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default AITraining;
