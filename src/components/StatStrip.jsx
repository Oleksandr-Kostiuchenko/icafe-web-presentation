import AnimatedNumber from "./AnimatedNumber";

export default function StatStrip({ stats, dark = false }) {
  return (
    <div
      className={
        "mt-8 grid grid-cols-2 gap-px border sm:grid-cols-4 " +
        (dark ? "border-paper/15 bg-paper/15" : "border-ink/10 bg-ink/10")
      }
    >
      {stats.map((stat, i) => (
        <div key={stat.label} className={dark ? "bg-anthracite p-5" : "bg-paper p-5"}>
          <div className={"tabular font-text text-[1.6rem] font-extrabold leading-none sm:text-[2rem] " + (dark ? "text-paper" : "text-ink")}>
            <AnimatedNumber value={stat.value} delay={i * 0.1} />
          </div>
          <div className={"mt-2.5 max-w-[15rem] text-[12.5px] leading-snug " + (dark ? "text-paper/60" : "text-ink-soft")}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
