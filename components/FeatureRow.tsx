import { ReactNode } from "react";

interface FeatureRowProps {
  overline: string;
  title: string;
  description: string;
  visual: ReactNode;
  reverse?: boolean;
  id?: string;
}

export default function FeatureRow({
  overline,
  title,
  description,
  visual,
  reverse,
  id,
}: FeatureRowProps) {
  return (
    <div id={id} className="py-20 md:py-28">
      <div className="max-w-[1180px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className={`scroll-animate ${reverse ? "lg:order-2" : ""}`}>
          <span
            className="inline-block text-xs font-medium tracking-[0.1em] uppercase px-3 py-1 rounded-md mb-5"
            style={{
              color: "var(--color-accent-light)",
              background: "rgba(109, 59, 239, 0.08)",
            }}
          >
            {overline}
          </span>
          <h2 className="text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.02em] mb-4">
            {title}
          </h2>
          <p className="text-text-secondary text-base leading-[1.7] max-w-[480px] mb-6">
            {description}
          </p>
          <a
            href="#cta"
            className="text-sm inline-flex items-center gap-1.5 font-medium group/link transition-colors duration-200"
            style={{ color: "var(--color-accent-light)" }}
          >
            Learn more{" "}
            <span className="group-hover/link:translate-x-1 transition-transform duration-200">
              &#8594;
            </span>
          </a>
        </div>
        <div className={`scroll-animate ${reverse ? "lg:order-1" : ""}`}>
          {visual}
        </div>
      </div>
    </div>
  );
}

export function ProgressBarsVisual() {
  const widths = [85, 60, 92, 45];
  return (
    <div
      className="rounded-xl p-6 md:p-8"
      style={{
        background: "rgba(255, 255, 255, 0.02)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      <div
        className="text-xs font-[family-name:var(--font-mono)] mb-4"
        style={{ color: "rgba(109, 59, 239, 0.5)" }}
      >
        financial_ontology.analyze()
      </div>
      <div className="flex flex-col gap-3">
        {widths.map((w, i) => (
          <div
            key={i}
            className="h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255, 255, 255, 0.04)" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--color-accent), var(--color-accent-secondary))",
                width: `${w}%`,
                animation:
                  "slide-right 2s cubic-bezier(0.16,1,0.3,1) infinite alternate",
                animationDelay: `${i * 0.3}s`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-5 flex justify-between text-xs text-text-muted">
        <span>Concepts parsed: 1,247</span>
        <span className="text-accent-light">98.3% accuracy</span>
      </div>
    </div>
  );
}

export function AgentFlowVisual() {
  const nodes = [
    { emoji: "\u{1F4E5}", label: "Ingest" },
    { emoji: "\u{1F9E0}", label: "Router" },
    { emoji: "\u{1F4C8}", label: "Analysis" },
    { emoji: "\u{1F4C4}", label: "Documents" },
    { emoji: "\u2705", label: "Compliance" },
  ];
  return (
    <div
      className="rounded-xl p-6 md:p-8"
      style={{
        background: "rgba(255, 255, 255, 0.02)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        {nodes.map((node, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-2">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-base"
                style={{
                  border:
                    i === 1
                      ? "1px solid rgba(109, 59, 239, 0.25)"
                      : "1px solid rgba(255, 255, 255, 0.06)",
                  background:
                    i === 1
                      ? "rgba(109, 59, 239, 0.08)"
                      : "rgba(255, 255, 255, 0.02)",
                }}
              >
                {node.emoji}
              </div>
              <span className="text-[0.6rem] text-text-muted text-center">
                {node.label}
              </span>
            </div>
            {i < nodes.length - 1 && (
              <div
                className="flex-1 h-px min-w-[16px]"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.04), rgba(109,59,239,0.2), rgba(255,255,255,0.04))",
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuditLogVisual() {
  const logs = [
    {
      time: "14:32:01",
      agent: "ComplianceBot",
      action: "Verified KYC documentation",
      status: "pass",
    },
    {
      time: "14:32:03",
      agent: "DocAgent",
      action: "Generated pitchbook v2.4",
      status: "pass",
    },
    {
      time: "14:32:05",
      agent: "Router",
      action: "Escalated to human review",
      status: "review",
    },
    {
      time: "14:32:08",
      agent: "AnalysisBot",
      action: "Sensitivity model updated",
      status: "pass",
    },
  ];
  return (
    <div
      className="rounded-xl p-5 md:p-6 font-[family-name:var(--font-mono)] text-xs"
      style={{
        background: "rgba(255, 255, 255, 0.02)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      <div className="flex items-center gap-2 mb-4 text-text-muted">
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{
            background: "var(--color-accent)",
            animation: "pulse-dot 3s ease-in-out infinite",
          }}
        />
        audit_trail.log
      </div>
      {logs.map((log, i) => (
        <div
          key={i}
          className="flex gap-3 py-2.5"
          style={{
            borderBottom:
              i < logs.length - 1
                ? "1px solid rgba(255, 255, 255, 0.04)"
                : "none",
          }}
        >
          <span className="text-text-muted shrink-0">{log.time}</span>
          <span className="shrink-0 text-accent-light">
            [{log.agent}]
          </span>
          <span className="text-text-secondary flex-1">{log.action}</span>
          <span
            className={
              log.status === "pass"
                ? "text-accent-secondary"
                : "text-accent-light"
            }
          >
            {log.status === "pass" ? "\u2713" : "\u25CF"}
          </span>
        </div>
      ))}
    </div>
  );
}

export function IntegrationVisual() {
  const systems = [
    "Bloomberg",
    "Salesforce",
    "S&P Capital IQ",
    "Excel",
    "Internal DB",
    "Custodian API",
  ];
  return (
    <div
      className="rounded-xl p-6 md:p-8"
      style={{
        background: "rgba(255, 255, 255, 0.02)",
        border: "1px solid rgba(255, 255, 255, 0.06)",
      }}
    >
      <div className="grid grid-cols-3 gap-3">
        {systems.map((sys) => (
          <div
            key={sys}
            className="rounded-lg p-3 text-center transition-colors duration-200 hover:bg-white/[0.03]"
            style={{ border: "1px solid rgba(255, 255, 255, 0.06)" }}
          >
            <div
              className="w-8 h-8 mx-auto mb-2 rounded-lg flex items-center justify-center text-xs text-accent-light"
              style={{
                background: "rgba(109, 59, 239, 0.06)",
              }}
            >
              {sys[0]}
            </div>
            <span className="text-[0.7rem] text-text-secondary">{sys}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 text-center text-xs text-text-muted">
        <span className="text-accent-secondary">&#10003;</span> Connected via
        GeniosAI Bridge &mdash; zero migration required
      </div>
    </div>
  );
}
