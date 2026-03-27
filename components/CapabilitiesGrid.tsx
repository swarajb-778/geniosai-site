const capabilities = [
  {
    icon: "\u{1F9E0}",
    label: "Financial Intelligence",
    desc: "Purpose-built ontology for financial concepts and calculations",
  },
  {
    icon: "\u{1F500}",
    label: "Task Router",
    desc: "Dynamic routing that decomposes complex workflows",
  },
  {
    icon: "\u{1F4C4}",
    label: "Doc Generation",
    desc: "Autonomous pitchbook and report creation",
  },
  {
    icon: "\u{1F5A5}\uFE0F",
    label: "Dynamic Interfaces",
    desc: "Custom UIs generated on the fly for each workflow",
  },
  {
    icon: "\u{1F517}",
    label: "Seamless Integration",
    desc: "Zero rip-and-replace with existing systems",
  },
  {
    icon: "\u{1F6E1}\uFE0F",
    label: "Audit & Compliance",
    desc: "Every action logged, explainable, and traceable",
  },
];

export default function CapabilitiesGrid() {
  return (
    <section id="capabilities" className="py-24 md:py-32">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16 scroll-animate">
          <p className="text-xs font-medium tracking-[0.15em] uppercase mb-4 text-text-muted">
            Agentic Platform
          </p>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-[1.15] tracking-[-0.02em] mb-4">
            Built from first principles for financial AI
          </h2>
          <p className="text-text-secondary text-base leading-relaxed max-w-[540px] mx-auto">
            Not a copilot bolted onto legacy software. A fully async,
            distributed agentic platform designed for enterprise-grade financial
            workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((cap, i) => (
            <div
              key={cap.label}
              className="scroll-animate group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1"
              data-delay={String((i % 3) + 1)}
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-base mb-4"
                style={{
                  background: "rgba(109, 59, 239, 0.08)",
                  border: "1px solid rgba(109, 59, 239, 0.12)",
                }}
              >
                {cap.icon}
              </div>
              <h3 className="text-[0.95rem] font-semibold mb-2">
                {cap.label}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
