import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Code2 } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { experience } from "../data/profile";

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHeader
          eyebrow="Experience"
          title={
            <>
              Remote work, <span className="text-gradient">real impact.</span>
            </>
          }
          sub="AI training contracts and freelance product engineering, all delivered remotely."
        />

        <div ref={ref} className="relative">
          <div className="absolute left-[15px] lg:left-[200px] top-3 bottom-3 w-px bg-white/10" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-[15px] lg:left-[200px] top-3 bottom-3 w-px origin-top bg-gradient-to-b from-primary via-coral to-violet"
          />

          <div className="space-y-6 sm:space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.04 * i }}
                className="relative grid lg:grid-cols-[200px_1fr] gap-3 lg:gap-12 pl-12 lg:pl-0"
              >
                <div className="lg:text-right lg:pr-12 pt-1.5">
                  <p className="font-mono text-sm text-zinc-300">{job.period}</p>
                  <p className="text-xs text-zinc-500 mt-1">{job.type}</p>
                </div>

                <span
                  className={`absolute left-0 lg:left-[185px] top-0.5 grid place-items-center w-[31px] h-[31px] rounded-full bg-ink border ${
                    job.ai ? "border-violet/60 text-violet" : "border-primary/60 text-primary"
                  }`}
                >
                  {job.ai ? <Sparkles size={14} /> : <Code2 size={14} />}
                </span>

                <div className="card card-glow p-6 sm:p-8 group">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
                    <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">{job.role}</h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    <span className="text-gradient font-semibold">{job.company}</span>
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${job.ai ? "bg-violet/15 text-violet" : "bg-primary/15 text-primary-dark dark:text-primary"}`}>
                      {job.ai ? "AI training" : "Product engineering"}
                    </span>
                  </div>
                  <ul className="space-y-2.5 mb-6">
                    {job.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-zinc-400 text-sm sm:text-base leading-relaxed">
                        <span className="mt-2 sm:mt-2.5 w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-primary transition-colors shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
