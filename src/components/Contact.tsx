import { useState } from "react";
import { Send, Copy, Check, Linkedin, Github, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", type: "", message: "" });
  const [copied, setCopied] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type || "Not specified"}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Project inquiry from ${form.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const input =
    "w-full bg-white/[0.04] text-white border border-white/10 rounded-2xl px-4 py-3.5 text-base focus:outline-none focus:border-primary/70 focus:bg-white/[0.06] transition-colors placeholder:text-zinc-500";

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2rem] sm:rounded-[2.5rem] p-[1.5px] bg-gradient-to-br from-primary/70 via-coral/50 to-violet/70"
        >
          <div className="relative rounded-[1.95rem] sm:rounded-[2.45rem] bg-surface overflow-hidden p-6 sm:p-10 lg:p-14">
            <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-violet/20 blur-[120px] pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px] pointer-events-none" />

            <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-14">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-600 dark:text-emerald-300 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> {profile.availability}
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.05] mt-6">
                  Got a project?
                  <br />
                  <span className="text-gradient">Let's build it.</span>
                </h2>
                <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mt-6 max-w-md">
                  A product, an internal tool or an AI evaluation queue: tell me what you need. I reply within 24 hours.
                </p>

                <button onClick={copyEmail} className="group mt-9 flex items-center gap-4 text-left max-w-full" aria-label="Copy email address">
                  <span className="grid place-items-center w-12 h-12 shrink-0 rounded-2xl bg-white/[0.06] border border-white/10 text-white group-hover:bg-white group-hover:text-black transition-colors">
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-zinc-500">{copied ? "Copied!" : "Click to copy"}</span>
                    <span className="block text-white text-base sm:text-xl font-medium truncate">{profile.email}</span>
                  </span>
                </button>

                <div className="flex flex-wrap gap-3 mt-8">
                  {[
                    { href: profile.socials.linkedin, label: "LinkedIn", icon: Linkedin },
                    { href: profile.socials.github, label: "GitHub", icon: Github },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 text-zinc-300 hover:text-white hover:border-white/30 transition-colors text-sm"
                    >
                      <s.icon size={16} /> {s.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>

              <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4">
                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                  <input aria-label="Name" name="name" value={form.name} onChange={onChange} required className={input} placeholder="Your name" autoComplete="name" />
                  <input aria-label="Email" type="email" name="email" value={form.email} onChange={onChange} required className={input} placeholder="you@company.com" autoComplete="email" />
                </div>
                <select aria-label="Project type" name="type" value={form.type} onChange={onChange} className={`${input} appearance-none`}>
                  <option value="" className="bg-surface">Project type (optional)</option>
                  <option className="bg-surface">AI training or evaluation</option>
                  <option className="bg-surface">Web app or MVP</option>
                  <option className="bg-surface">Dashboard or internal tool</option>
                  <option className="bg-surface">Ongoing contract</option>
                </select>
                <textarea aria-label="Message" name="message" value={form.message} onChange={onChange} required rows={6} className={input} placeholder="Tell me about your project" />
                <button type="submit" className="btn-primary w-full">
                  Send message <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
