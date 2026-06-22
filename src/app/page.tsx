"use client";

import { useState } from "react";
import { tools } from "@/data/tools";
import ToolPage from "@/components/ToolPage";
import FridaFooter from "@/components/FridaFooter";

export default function Home() {
  const [active, setActive] = useState(0);

  return (
    <>
      <nav className="sticky top-0 z-50 flex overflow-x-auto bg-white/72 backdrop-blur-[18px] backdrop-saturate-[160%] border-b border-black/8 shadow-[0_1px_0_rgba(255,255,255,0.6),0_2px_16px_rgba(0,0,0,0.06)]"
        style={{ scrollbarWidth: "none" }}
      >
        {tools.map((t, i) => (
          <button
            key={t.id}
            onClick={() => {
              setActive(i);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex-none px-7 h-[52px] font-display text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap cursor-pointer transition-colors bg-transparent"
            style={{
              borderTop: "none",
              borderLeft: "none",
              borderRight: "none",
              borderBottom: `2px solid ${active === i ? "#0052E0" : "transparent"}`,
              color: active === i ? "#0052E0" : "rgba(0,0,0,0.35)",
            }}
          >
            {t.name}
          </button>
        ))}
      </nav>

      <ToolPage tool={tools[active]} />
      <FridaFooter />
    </>
  );
}
