"use client";
import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export default function MacbookScrollSection() {
  return (
    <div className="relative w-full overflow-hidden bg-black">
      <MacbookScroll
        title={
          <span className="text-[clamp(1.5rem,3vw,2.5rem)] leading-tight tracking-[-0.02em]">
            The Revolution in Finance
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg, #c4b5fd, #a78bfa, #6d3bef)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Can&apos;t Wait.
            </span>
          </span>
        }
        src="/dashboard.png"
        showGradient={false}
      />
    </div>
  );
}
