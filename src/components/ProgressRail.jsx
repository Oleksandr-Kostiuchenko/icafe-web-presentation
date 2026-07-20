import { useEffect, useState } from "react";

const sections = [
  { id: "top", label: "Обкладинка" },
  { id: "audit", label: "Аудит" },
  { id: "ai", label: "AI-консультант" },
  { id: "impact", label: "Ефект" },
  { id: "growth", label: "Зростання" },
  { id: "roadmap", label: "Що далі" },
  { id: "next", label: "Наступний крок" },
];

export default function ProgressRail() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);
    if (!els.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.5 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Розділи презентації"
      className="fixed top-1/2 right-5 z-20 hidden -translate-y-1/2 flex-col gap-3 rounded-full border border-ink/10 bg-ink/5 p-2.5 backdrop-blur-md xl:flex"
    >
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          title={s.label}
          className={
            "block h-[7px] w-[7px] rounded-full bg-bronze transition-all duration-300 ease-out hover:scale-125 hover:opacity-70 " +
            (active === s.id ? "scale-[1.35] opacity-100" : "opacity-35")
          }
        />
      ))}
    </nav>
  );
}
