import { Layers, Brain, Gauge, LayoutDashboard, Rocket, Smartphone, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { services, process } from "../data/profile";

const icons: Record<string, LucideIcon> = { Layers, Brain, Gauge, LayoutDashboard, Rocket, Smartphone };
const tints = ["from-violet/30", "from-primary/25", "from-coral/25", "from-sky-500/20", "from-emerald-500/20", "from-primary/20"];

const Services = () => (
  <section id="services" className="section">
    <div className="wrap">
      <SectionHeader
        eyebrow="Services"
        title={
          <>
            What I can <span className="text-gradient">do for you.</span>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {services.map((s, i) => {
          const Icon = icons[s.icon] ?? Layers;
          const big = i === 0;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
              }}
              className={`card card-glow spotlight group p-7 sm:p-8 overflow-hidden ${big ? "ring-1 ring-primary/30" : ""}`}
            >
              <div className={`absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br ${tints[i]} to-transparent blur-2xl opacity-70`} />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/10 grid place-items-center text-white mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={22} />
                </div>
                <h3 className="font-bold text-white mb-3 text-xl">{s.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{s.description}</p>
                {big && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Benchmarks", "RLHF", "SFT", "Rubrics"].map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-20 sm:mt-24">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8 sm:mb-10">How a project with me runs</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {process.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card p-7"
            >
              <span className="font-display text-5xl font-bold text-gradient">{p.step}</span>
              <h4 className="text-lg font-semibold text-white mt-4 mb-2">{p.title}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Services;
