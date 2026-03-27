const tiers = [
  {
    step: "01",
    title: "Understand",
    desc: "Agents ingest your data and learn your specific financial operation.",
    features: [
      "Ingest proprietary data sources",
      "Map financial ontology & relationships",
      "Learn workflow-specific rules",
      "Calibrate to your compliance framework",
    ],
    highlighted: false,
  },
  {
    step: "02",
    title: "Orchestrate",
    desc: "An intelligent router decomposes tasks and coordinates specialized agents.",
    features: [
      "Dynamic task decomposition",
      "Specialized agent assignment",
      "Real-time inter-agent coordination",
      "Human-in-the-loop escalation",
      "Priority-based scheduling",
    ],
    highlighted: true,
  },
  {
    step: "03",
    title: "Execute",
    desc: "Agents deliver production-grade work with complete audit trails.",
    features: [
      "Autonomous document generation",
      "Model building & scenario analysis",
      "Full audit logging at every step",
      "Quality assurance & verification",
    ],
    highlighted: false,
  },
];

export default function ProcessTiers() {
  return (
    <section id="process" className="py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16 scroll-animate">
          <p className="text-xs font-medium tracking-[0.15em] uppercase mb-4 text-text-muted">
            How It Works
          </p>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-[1.15] tracking-[-0.02em] mb-4">
            Agents that reason, not just retrieve
          </h2>
          <p className="text-text-secondary text-base leading-relaxed max-w-[540px] mx-auto">
            GeniosAI deploys specialized agents that understand financial
            context, collaborate in real time, and execute multi-step workflows
            autonomously.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tiers.map((tier, i) => (
            <div
              key={tier.step}
              className="relative rounded-xl p-7 transition-all duration-300 scroll-animate"
              data-delay={String(i + 1)}
              style={{
                background: tier.highlighted
                  ? "rgba(109, 59, 239, 0.04)"
                  : "rgba(255, 255, 255, 0.02)",
                border: tier.highlighted
                  ? "1px solid rgba(109, 59, 239, 0.15)"
                  : "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <div
                className="text-[2.5rem] font-bold leading-none mb-4"
                style={{
                  color: tier.highlighted
                    ? "rgba(109, 59, 239, 0.2)"
                    : "rgba(255, 255, 255, 0.06)",
                }}
              >
                {tier.step}
              </div>
              <h3 className="text-lg font-semibold mb-2">{tier.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-6">
                {tier.desc}
              </p>

              <ul className="flex flex-col gap-2.5">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-sm text-text-secondary"
                  >
                    <span className="mt-0.5 shrink-0 text-xs text-accent-secondary">
                      &#10003;
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
