import type { Tool } from "@/data/tools";
import GeoShapes from "./GeoShapes";

const statusClasses: Record<string, string> = {
  ga: "bg-[#e6f9ed] text-[#1a6b35] border-[#a8dfc0]",
  beta: "bg-[#fffbe6] text-[#7a6000] border-[#ffe080]",
  free: "bg-[#e6f0ff] text-[#0040b0] border-[#a0c0ff]",
  plus: "bg-[#fff3e6] text-[#7a3a00] border-[#ffcc99]",
};
const statusLabels: Record<string, string> = {
  ga: "GA", beta: "Beta", free: "Free", plus: "Pro/Enterprise",
};

export default function ToolPage({ tool }: { tool: Tool }) {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-18 pb-14 md:px-12" style={{ background: tool.heroBg }}>
        <GeoShapes shapes={tool.shapes} />
        <div className="relative z-10">
          <p className="font-display text-[10px] font-semibold tracking-[0.25em] uppercase text-white/40 mb-4">
            {tool.eyebrow}
          </p>
          <h1 className="font-display font-black uppercase leading-[0.93] text-white mb-5 text-[clamp(52px,7vw,88px)]">
            {tool.headline.map((line, i) => (
              <span key={i}>
                {i === 1 ? <span className="bg-yellow text-black px-1">{line}</span> : line}
                {i < tool.headline.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p className="text-[15px] text-white/60 max-w-[560px] leading-relaxed mb-8">{tool.sub}</p>
          <div className="flex flex-wrap gap-2">
            {tool.tags.map((t) => (
              <span key={t} className="font-display text-[10px] font-bold tracking-[0.18em] uppercase px-3 py-1 rounded-sm border border-white/18 text-white/55">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="h-px bg-border mx-6 md:mx-12" />

      {/* SECTIONS */}
      {tool.sections.map((section, si) => (
        <section key={si} className="bg-surface border-b border-border px-6 py-13 md:px-12">
          <p className="font-display text-[10px] font-semibold tracking-[0.25em] uppercase text-blue mb-1.5">
            {section.label}
          </p>
          <h2 className="font-display font-black uppercase leading-none text-ink mb-2.5 text-[clamp(28px,3.5vw,42px)]">
            {section.title}
          </h2>
          {section.desc && (
            <p className="text-[13.5px] text-muted max-w-[520px] leading-[1.7] mb-8">{section.desc}</p>
          )}

          {/* CARDS */}
          {section.cards && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {section.cards.map((card, ci) => {
                const isHi = card.variant === "hi";
                const isHi2 = card.variant === "hi2";
                const cardBg = card.style
                  ? ""
                  : isHi ? "bg-blue border-blue" : isHi2 ? "bg-[#f0faf4] border-[#c4e8d4]" : "bg-bg border-border";
                return (
                  <div
                    key={ci}
                    className={`rounded-md border p-6 ${cardBg}`}
                    style={card.style ? Object.fromEntries(card.style.split(" ").map(s => {
                      const [k, v] = s.split(/[[\]]/g).filter(Boolean);
                      return k === "bg" ? ["background", v] : ["borderColor", v];
                    })) : undefined}
                  >
                    <span className={`font-display text-[8.5px] font-bold tracking-[0.18em] uppercase block mb-2 ${
                      card.tagStyle ?? (isHi ? "text-white/60" : isHi2 ? "text-[#1a7a44]" : "text-blue")
                    }`}>
                      {card.tag}
                    </span>
                    <p className={`font-display text-xl font-black uppercase leading-tight mb-2 ${
                      isHi ? "text-white" : isHi2 ? "text-[#0a2a18]" : "text-ink"
                    }`}>
                      {card.name}
                    </p>
                    <p className={`text-[13px] leading-relaxed mb-3.5 ${
                      isHi ? "text-white/82" : isHi2 ? "text-[#1a3a28]" : "text-muted"
                    }`}>
                      {card.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {card.badges.map((b) => (
                        <span key={b} className={`font-display text-[9.5px] font-bold tracking-[0.12em] uppercase px-2 py-0.5 rounded-sm border ${
                          isHi ? "bg-black/28 border-black/10 text-white" : isHi2 ? "bg-[#d4f0e4] border-[#a8d8c0] text-[#1a5a34]" : "bg-[#E8E6E0] border-[#C8C4BC] text-[#333]"
                        }`}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TABLE */}
          {section.table && (
            <div className="overflow-x-auto -webkit-overflow-scrolling-touch">
              <table className="w-full border-collapse text-[13px] min-w-[500px]">
                <thead>
                  <tr>
                    {section.table.headers.map((h) => (
                      <th key={h} className="font-display text-[8.5px] font-bold tracking-[0.2em] uppercase text-muted text-left p-3 border-b border-border bg-bg">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, ri) => (
                    <tr key={ri} className="hover:bg-bg group">
                      <td className={`p-3 border-b border-border align-top leading-relaxed text-[#333] ${ri === section.table!.rows.length - 1 ? "!border-none" : ""}`}>
                        <code className="font-mono text-[10.5px] text-blue bg-[#EEF3FF] px-1.5 py-0.5 border border-[#C8D8FF] rounded-sm">
                          {row.endpoint}
                        </code>
                      </td>
                      <td className={`p-3 border-b border-border align-top leading-relaxed text-[#333] ${ri === section.table!.rows.length - 1 ? "!border-none" : ""}`}>
                        {row.what}
                      </td>
                      <td className={`p-3 border-b border-border align-top leading-relaxed text-[#333] ${ri === section.table!.rows.length - 1 ? "!border-none" : ""}`}>
                        <span className={`font-display text-[9px] font-bold tracking-[0.13em] uppercase px-2 py-0.5 rounded-sm border whitespace-nowrap ${statusClasses[row.status]}`}>
                          {statusLabels[row.status]}
                        </span>
                      </td>
                      <td className={`p-3 border-b border-border align-top leading-relaxed text-[#333] ${ri === section.table!.rows.length - 1 ? "!border-none" : ""}`}>
                        {row.when}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      {/* STRIPE */}
      <section className="px-6 py-10 md:px-12" style={{ background: tool.stripeBg ?? "#0052E0" }}>
        <p className="font-display font-black uppercase leading-[1.15] text-white text-[clamp(20px,2.8vw,34px)]">
          {tool.stripe.split(". ").map((sentence, i, arr) => (
            <span key={i}>
              {sentence.includes("CODING AGÉNTICO") || sentence.includes("MULTIMODALIDAD NATIVA REAL") || sentence.includes("BÚSQUEDA + RAZONAMIENTO + CITAS") || sentence.includes("PODCAST DE DOS PERSONAS")
                ? sentence.split(/(CODING AGÉNTICO|MULTIMODALIDAD NATIVA REAL|BÚSQUEDA \+ RAZONAMIENTO \+ CITAS|PODCAST DE DOS PERSONAS)/).map((part, pi) =>
                    ["CODING AGÉNTICO", "MULTIMODALIDAD NATIVA REAL", "BÚSQUEDA + RAZONAMIENTO + CITAS", "PODCAST DE DOS PERSONAS"].includes(part)
                      ? <span key={pi} className="bg-yellow text-black px-1">{part}</span>
                      : part
                  )
                : sentence}
              {i < arr.length - 1 ? ". " : ""}
            </span>
          ))}
        </p>
      </section>

      {/* DECISIONS */}
      <section className="bg-surface border-b border-border px-6 py-13 md:px-12">
        <p className="font-display text-[10px] font-semibold tracking-[0.25em] uppercase text-blue mb-1.5">
          04 — ¿Cuándo usar {tool.name}?
        </p>
        <h2 className="font-display font-black uppercase leading-none text-ink mb-6 text-[clamp(28px,3.5vw,42px)]">
          Cuándo tiene sentido elegirlo
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-md overflow-hidden">
          {tool.decisions.map((d, i) => (
            <div key={i} className="bg-surface p-5">
              <p className="font-display text-[11px] font-bold tracking-[0.15em] uppercase text-muted mb-2">
                {d.question}
              </p>
              <p className="font-display text-[17px] font-black uppercase text-ink leading-tight mb-1.5">
                {d.answer}
              </p>
              <p className="text-xs text-muted leading-relaxed">{d.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface border-t border-border px-6 py-9 md:px-12 flex items-center justify-between flex-wrap gap-4">
        <p className="font-display text-[9.5px] font-semibold tracking-[0.2em] uppercase text-[#aaa]">
          {tool.footerLabel}
        </p>
        <a href={tool.footerLink.href} target="_blank" rel="noopener" className="font-display text-[9.5px] font-semibold tracking-[0.2em] uppercase text-blue no-underline">
          {tool.footerLink.text}
        </a>
      </footer>
    </div>
  );
}
