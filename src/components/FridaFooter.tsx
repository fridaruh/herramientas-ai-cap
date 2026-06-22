const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fridaruiz/" },
  { label: "Instagram", href: "https://www.instagram.com/frida.ruh/" },
  { label: "X / Twitter", href: "https://x.com/frida_ruh" },
  { label: "KiwiHub", href: "https://kiwihub.ai" },
  { label: "AI The New Sexy", href: "https://www.instagram.com/aithenewsexy/" },
];

export default function FridaFooter() {
  return (
    <footer className="bg-[#0A0A0A] px-6 pt-10 pb-8 md:px-12 flex flex-col items-center gap-4 text-center">
      <p className="font-display text-[11px] font-semibold tracking-[0.25em] uppercase text-white/30">
        Hecho con ♥ por
      </p>
      <p className="font-display font-black uppercase text-white tracking-tight text-[clamp(22px,3vw,36px)]">
        Frida <span className="text-yellow">Ruh</span>
      </p>
      <div className="flex gap-3.5 flex-wrap justify-center mt-1">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener"
            className="font-display text-[10.5px] font-bold tracking-[0.18em] uppercase text-white/45 no-underline px-3.5 py-1.5 border border-white/15 rounded-sm transition-colors hover:text-yellow hover:border-yellow"
          >
            {l.label}
          </a>
        ))}
      </div>
      <p className="font-body text-[11px] text-white/18 mt-2">
        © 2025 · AI specialist, educator & entrepreneur · Brighton, UK
      </p>
    </footer>
  );
}
