/** Fixed aurora + grid background behind the whole site. Adapts to light/dark. */
const Background = () => (
  <div aria-hidden className="fixed inset-0 pointer-events-none overflow-hidden">
    <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-primary blur-[140px] animate-aurora" style={{ opacity: "var(--glow)" }} />
    <div className="absolute top-[25%] -right-[15%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-violet blur-[150px] animate-aurora [animation-delay:-6s]" style={{ opacity: "var(--glow)" }} />
    <div className="absolute -bottom-[25%] left-[15%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full bg-coral blur-[150px] animate-aurora [animation-delay:-12s]" style={{ opacity: "calc(var(--glow) * 0.7)" }} />
    <div className="absolute inset-0 [background-image:linear-gradient(rgb(var(--grid)/.04)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--grid)/.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
  </div>
);

export default Background;
