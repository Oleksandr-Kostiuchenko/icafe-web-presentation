import Reveal from "./Reveal";
import StatStrip from "./StatStrip";

const stats = [
  {
    value: "+15",
    label: " потенціних бронювань на місяць, які приходять з сайту",
  },
  {
    value: "≈900 €",
    label: "потенційний додатковий оборот на місяць ",
  },
  { value: "≈10 800 €", label: "у перерахунку на рік " },
  {
    value: "24/7",
    label:
      "AI-консультант працює, та приваблює клієнтів поки персонал зайнятий",
  },
];

export default function Impact() {
  return (
    <section id="impact" className="bg-paper px-6 py-22 md:px-10 md:py-32">
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <p className="eyebrow text-bronze">
            Очікуваний ефект · ілюстративний приклад
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-3 text-balance font-display text-[1.8rem] leading-[1.16] font-semibold text-ink md:text-[2.5rem]">
            Скільки це може означати в{" "}
            <em className="text-bronze italic">реальних гостях</em>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[38rem] text-[1.05rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
            Приблизний розрахунок
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <StatStrip stats={stats} />
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-6 max-w-[38rem] border-l-2 border-bronze pl-4 text-[13.5px] leading-relaxed text-ink-soft">
            Розрахунок: 1 бронювання × ~2 гостей × середній чек ~30 € ≈ 900
            €/міс.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
