import Reveal from "./Reveal";

const items = [
  "Автоматичні нагадування про бронювання - менше «no-show».",
  "AI сам пропонує вільні слоти, коли улюблений час гостя зайнятий.",
  "Той самий AI-консультант - в Instagram Direct і WhatsApp, а не тільки на сайті.",
  "Просте зведення: про що найчастіше питають гості, скільки бронювань AI зробив сам.",
  "Автоматичний збір відгуків після візиту - щоб розділ відгуків заповнювався сам.",
  "Розсилка постійним гостям про вечори під зорями чи нові десерти Валентини.",
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="bg-paper px-6 py-22 md:px-10 md:py-32">
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <p className="eyebrow text-bronze">Що далі</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-3 text-balance font-display text-[1.8rem] leading-[1.16] font-semibold text-ink md:text-[2.5rem]">
            AI-консультант - це{" "}
            <em className="text-bronze italic">лише початок</em>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[38rem] text-[1.05rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
            Не зараз і не одразу - але ось напрямки, які логічно підуть далі,
            коли буде зручно.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-4">
          {items.map((item, i) => (
            <Reveal
              key={item}
              delay={0.05 * i}
              className="flex items-start gap-3.5"
            >
              <span className="mt-[0.55em] h-[7px] w-[7px] shrink-0 rotate-45 bg-bronze" />
              <p className="text-[15px] leading-relaxed text-ink-soft">
                {item}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
