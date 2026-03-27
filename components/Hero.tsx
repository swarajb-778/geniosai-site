import { PulseBeams } from "@/components/ui/pulse-beams";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-24">
      {/* Auth0-style contained gradient backdrop panel */}
      <div className="mx-4 md:mx-6 lg:mx-8">
        <div
          className="relative rounded-3xl overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
          style={{
            background: "#050510",
          }}
        >
          {/* Pulse Beams background */}
          <PulseBeams />
          {/* Subtle gradient overlays */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div
              className="absolute w-[1000px] h-[700px] top-[-20%] left-1/2 -translate-x-1/2"
              style={{
                background:
                  "radial-gradient(ellipse 70% 55% at 50% 30%, rgba(90, 50, 170, 0.12) 0%, rgba(60, 30, 130, 0.05) 45%, transparent 70%)",
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-[40%]"
              style={{
                background:
                  "linear-gradient(to top, #050510, transparent)",
              }}
            />
          </div>

          {/* Content */}
          <div className="max-w-[1180px] mx-auto px-6 md:px-10 relative z-10">
            <div className="text-center max-w-[800px] mx-auto">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8"
                style={{
                  background: "rgba(109, 59, 239, 0.08)",
                  border: "1px solid rgba(109, 59, 239, 0.15)",
                  color: "var(--color-accent-light)",
                  animation:
                    "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: "var(--color-accent)",
                    animation: "pulse-dot 3s ease-in-out infinite",
                  }}
                />
                Now building &middot; San Francisco
              </div>

              <h1
                className="text-[clamp(2.8rem,6vw,4.8rem)] font-bold leading-[1.08] tracking-[-0.03em] mb-6"
                style={{
                  animation:
                    "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.25s both",
                }}
              >
                Autonomous{" "}
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-accent-light), var(--color-accent-secondary))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  agents
                </span>{" "}
                for financial operations
              </h1>

              <p
                className="text-lg leading-relaxed text-text-secondary max-w-[580px] mx-auto mb-10"
                style={{
                  animation:
                    "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both",
                }}
              >
                GeniosAI is an agentic AI platform designed from first
                principles to eliminate non-billable overhead in
                finance&nbsp;&mdash; not organize it.
              </p>

              <div
                className="flex gap-4 items-center justify-center flex-wrap"
                style={{
                  animation:
                    "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.55s both",
                }}
              >
                <a
                  href="#cta"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-medium text-sm bg-accent text-white transition-all duration-200 hover:opacity-90"
                >
                  Request Early Access
                  <span aria-hidden>&#8594;</span>
                </a>
                <a
                  href="#process"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg font-medium text-sm transition-all duration-200 hover:bg-white/5"
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    color: "var(--color-text-primary)",
                  }}
                >
                  See How It Works
                </a>
              </div>
            </div>

            {/* Product visual — pipeline with images & animated flow */}
            <div
              className="mt-20 flex justify-center"
              style={{
                animation:
                  "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.7s both",
              }}
            >
              <div className="relative w-full max-w-[800px]">
                <div
                  className="rounded-2xl p-8 md:p-12 relative overflow-hidden"
                  style={{
                    background: "rgba(12, 12, 12, 0.6)",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {/* Nodes row with inline connectors */}
                  <div className="relative flex items-start justify-between">
                    {[
                      { img: "/icons/barcode.png", label: "Ingest" },
                      { img: "/icons/computer.png", label: "Router" },
                      { img: "/icons/monitor.png", label: "Analysis" },
                      { img: "/icons/budget.png", label: "Documents" },
                      { img: "/icons/mobile (1).png", label: "Compliance" },
                    ].map((node, i) => (
                      <div key={i} className="flex items-center flex-1 min-w-0">
                        {/* Node */}
                        <div className="flex flex-col items-center gap-3 w-16 md:w-20 shrink-0 mx-auto">
                          <div
                            className="w-14 h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center p-2.5 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_20px_rgba(109,59,239,0.3)] relative z-10"
                            style={{
                              background:
                                i === 1
                                  ? "rgba(109, 59, 239, 0.12)"
                                  : "rgba(255, 255, 255, 0.03)",
                              border:
                                i === 1
                                  ? "1px solid rgba(109, 59, 239, 0.3)"
                                  : "1px solid rgba(255, 255, 255, 0.08)",
                            }}
                          >
                            <img
                              src={node.img}
                              alt={node.label}
                              className="w-full h-full object-contain"
                              draggable={false}
                            />
                          </div>
                          <span className="text-[0.7rem] font-medium text-text-muted tracking-wide text-center">
                            {node.label}
                          </span>
                        </div>
                      </div>
                    ))}

                    {/* Animated connector lines — positioned between each pair of nodes */}
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={`connector-${i}`}
                        className="absolute top-[28px] md:top-[32px] h-[2px] hidden md:block overflow-hidden"
                        style={{
                          left: `${(i + 1) * 20 - 7}%`,
                          width: "14%",
                        }}
                      >
                        {/* Static faint track */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(255,255,255,0.04), rgba(109,59,239,0.15), rgba(255,255,255,0.04))",
                          }}
                        />
                        {/* Animated flowing pulse */}
                        <div
                          className="absolute inset-0 animate-connector-flow"
                          style={{
                            background:
                              "linear-gradient(90deg, transparent 0%, rgba(167,139,250,0.8) 40%, rgba(196,181,253,1) 50%, rgba(167,139,250,0.8) 60%, transparent 100%)",
                            backgroundSize: "200% 100%",
                            animationDelay: `${i * 0.3}s`,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
