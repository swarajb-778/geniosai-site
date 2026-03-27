const useCases = [
  {
    category: "Pitchbook",
    title: "Autonomous Pitchbook Generation",
    desc: "Agents generate, format, and iterate on pitchbooks \u2014 layouts, charts, and narratives \u2014 without human formatting overhead.",
  },
  {
    category: "Modeling",
    title: "Financial Model Building & Scenarios",
    desc: "Automated scenario analysis, sensitivity tables, and model adjustments that follow predictable financial patterns.",
  },
  {
    category: "Data",
    title: "Automated Data Reconciliation",
    desc: "Cross-reference data between systems, custodians, and internal records with full audit trail at every step.",
  },
  {
    category: "Compliance",
    title: "Real-Time Compliance Review",
    desc: "Multi-pass review workflows automated with agents that understand regulatory requirements natively.",
  },
  {
    category: "Analysis",
    title: "Sensitivity & Scenario Analysis",
    desc: "Rapid sensitivity runs and scenario modeling that would take analysts hours, completed in minutes.",
  },
  {
    category: "Reporting",
    title: "Portfolio & Client Reporting",
    desc: "Generate comprehensive client reports, portfolio summaries, and performance analyses autonomously.",
  },
];

export default function UseCaseCards() {
  return (
    <section
      id="usecases"
      className="py-24 md:py-32"
      style={{ background: "var(--color-bg-secondary)" }}
    >
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16 scroll-animate">
          <p className="text-xs font-medium tracking-[0.15em] uppercase mb-4 text-text-muted">
            Use Cases
          </p>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-[1.15] tracking-[-0.02em] mb-4">
            What GeniosAI agents can do
          </h2>
          <p className="text-text-secondary text-base leading-relaxed max-w-[540px] mx-auto">
            Purpose-built agents for the workflows that consume the most time in
            financial operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {useCases.map((uc, i) => (
            <div
              key={uc.title}
              className="scroll-animate group rounded-xl p-7 min-h-[220px] flex flex-col justify-between transition-all duration-300 cursor-pointer hover:-translate-y-1"
              data-delay={String((i % 3) + 1)}
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <div>
                <span
                  className="inline-block text-[0.65rem] font-medium tracking-[0.1em] uppercase px-2.5 py-1 rounded-md mb-4"
                  style={{
                    color: "var(--color-accent-light)",
                    background: "rgba(109, 59, 239, 0.06)",
                  }}
                >
                  {uc.category}
                </span>
                <h3 className="text-base font-semibold mb-3">{uc.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {uc.desc}
                </p>
              </div>
              <div
                className="mt-5 flex items-center gap-1.5 text-sm font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                style={{ color: "var(--color-accent-light)" }}
              >
                Learn more <span>&#8594;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
