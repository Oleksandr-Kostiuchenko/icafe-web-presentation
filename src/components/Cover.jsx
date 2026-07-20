import Reveal from "./Reveal";
import StatStrip from "./StatStrip";

const stats = [
  { value: "6", label: "реальних проблем знайдено на поточному сайті" },
  { value: "24/7", label: "AI-консультант, який вже відповідає гостям" },
  { value: "1 клік", label: "від запитання до бронювання столика" },
  { value: "0 €", label: "вартість цього аудиту та дзвінка" },
];

export default function Cover() {
  return (
    <section
      id="top"
      className="bg-paper px-6 pt-28 pb-22 md:px-10 md:pt-36 md:pb-32"
    >
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <p className="eyebrow text-bronze">
            Презентація проєкту · iCafe Sotogrande
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="mt-4 text-balance font-display text-[2.4rem] leading-[1.06] font-semibold tracking-tight text-ink sm:text-[3.4rem] md:text-[4.25rem]">
            Той самий заклад.
            <br />
            <em className="font-medium text-bronze italic">
              Зовсім інший
            </em>{" "}
            цифровий досвід.
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-[38rem] text-[1.05rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
            Це не презентація нового сайту. Це чесний аудит того, скільки гостей
            заклад втрачає щодня на старому сайті - і готове рішення, яке вже
            онлайн.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <StatStrip stats={stats} />
        </Reveal>

        <Reveal
          delay={0.26}
          className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-ink/10 pt-6 text-[13px] text-ink-soft"
        >
          <span>
            Підготовлено для{" "}
            <strong className="font-semibold text-ink">Валентини</strong>,
            засновниці iCafe Sotogrande
          </span>
          <span>·</span>
          <span>Олександр Костюченко</span>
          <span>·</span>
          <span>20 липня 2026</span>
        </Reveal>
      </div>
    </section>
  );
}
