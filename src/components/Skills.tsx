import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { skillGroups } from "../data/profile";

const Skills = () => (
  <section id="skills" className="section">
    <div className="wrap">
      <SectionHeader
        eyebrow="Stack"
        title={
          <>
            Tools I use <span className="text-gradient">every day.</span>
          </>
        }
      />

      <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: gi * 0.07 }}
            className="card p-6 sm:p-7"
          >
            <h3 className="font-mono text-xs text-zinc-500 uppercase tracking-[0.2em] mb-5">{group.title}</h3>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-2">
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="group flex flex-col items-center justify-center gap-2 py-4 px-1 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/20 hover:bg-white/[0.05] hover:-translate-y-1 transition-all"
                >
                  <div className="w-8 h-8 grid place-items-center">
                    {skill.icon ? (
                      <img src={skill.icon} alt="" width={32} height={32} loading="lazy" className="w-full h-full object-contain" />
                    ) : (
                      <Sparkles className="text-violet" size={24} />
                    )}
                  </div>
                  <span className="text-[11px] text-zinc-400 group-hover:text-white text-center leading-tight">{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
