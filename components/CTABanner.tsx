export default function CTABanner() {
  return (
    <section id="cta" className="py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "#08081a",
          }}
        >
          {/* Auth0-style muted gradient atmosphere */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div
              className="absolute w-[600px] h-[500px] top-[-20%] left-[10%]"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 30% 40%, rgba(80, 60, 160, 0.18) 0%, rgba(50, 30, 120, 0.06) 50%, transparent 70%)",
              }}
            />
            <div
              className="absolute w-[500px] h-[500px] bottom-[-20%] right-[5%]"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 70% 70%, rgba(100, 50, 190, 0.14) 0%, rgba(60, 30, 140, 0.05) 50%, transparent 70%)",
              }}
            />
            {/* Bottom accent line glow */}
            <div
              className="absolute bottom-0 left-[10%] right-[10%] h-[1px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(120, 70, 220, 0.3), rgba(80, 50, 180, 0.15), transparent)",
              }}
            />
          </div>

          <div className="relative z-10 p-12 md:p-20 text-center">
            <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.02em] mb-4">
              Stop paying analysts to
              <br />
              format slides
            </h2>
            <p className="text-base text-text-secondary max-w-[480px] mx-auto mb-10 leading-relaxed">
              Get early access to the agentic platform built for finance teams
              who want to do real work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hello@geniosai.co"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-medium text-sm bg-accent text-white transition-all duration-200 hover:opacity-90"
              >
                Request Early Access <span>&#8594;</span>
              </a>
              <a
                href="mailto:hello@geniosai.co"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg font-medium text-sm transition-all duration-200 hover:bg-white/5"
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  color: "var(--color-text-primary)",
                }}
              >
                Talk to Our Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
