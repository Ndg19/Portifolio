import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  center?: boolean;
}

const SectionHeader = ({ eyebrow, title, sub, center }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className={`mb-10 sm:mb-14 max-w-3xl ${center ? "mx-auto text-center" : ""}`}
  >
    <span className="eyebrow mb-5">
      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-coral" />
      {eyebrow}
    </span>
    <h2 className="text-[2.1rem] leading-[1.08] sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">{title}</h2>
    {sub && <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed">{sub}</p>}
  </motion.div>
);

export default SectionHeader;
