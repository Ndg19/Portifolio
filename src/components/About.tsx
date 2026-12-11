import { motion } from "framer-motion";
import { GraduationCap, Clock, Globe2, MessageSquare } from "lucide-react";
import SectionHeader from "./SectionHeader";
import { profile, education } from "../data/profile";

const item = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.6, delay: i * 0.07 },
});

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <SectionHeader
        eyebrow="About"
        title={
          <>
            Two worlds, <span className="text-gradient">one engineer.</span>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-6 gap-3 sm:gap-4">
        <motion.div {...item(0)} className="card p-7 sm:p-10 md:col-span-4 md:row-span-2">
          <div className="space-y-5 text-zinc-400 text-base sm:text-lg leading-relaxed">
            {profile.bio.map((p, i) => (
              <p key={i} className={i === 0 ? "text-zinc-200" : ""}>
                {p}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.div {...item(1)} className="card p-7 md:col-span-2">
          <Clock className="text-primary mb-4" size={22} />
          <p className="text-white font-semibold">Flexible hours</p>
          <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
            I adjust my schedule to overlap with your team, whether you're in the Americas, Europe or Asia.
          </p>
        </motion.div>

        <motion.div {...item(2)} className="card p-7 md:col-span-2">
          <MessageSquare className="text-coral mb-4" size={22} />
          <p className="text-white font-semibold">How I work</p>
          <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
            Async first, weekly demos and clear written updates in Slack, Notion, GitHub or Jira, whatever your team uses.
          </p>
        </motion.div>

        <motion.div {...item(3)} className="card p-7 md:col-span-3">
          <div className="flex items-center gap-2 mb-5">
            <GraduationCap className="text-violet" size={22} />
            <p className="text-white font-semibold">Education</p>
          </div>
          <ul className="space-y-4">
            {education.map((e) => (
              <li key={e.degree} className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                <div>
                  <p className="text-zinc-200 text-sm font-medium">{e.degree}</p>
                  <p className="text-zinc-500 text-sm">{e.institution}</p>
                </div>
                <span className="font-mono text-xs text-zinc-500 whitespace-nowrap">{e.period}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...item(4)} className="card p-7 md:col-span-3">
          <Globe2 className="text-emerald-500 mb-4" size={22} />
          <p className="text-white font-semibold">Remote, working worldwide</p>
          <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
            Clients and AI teams across the US, Europe and beyond. Fluent English (C1/C2) and Amharic.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {["Remote", "Contract", "Freelance", "Long term"].map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
