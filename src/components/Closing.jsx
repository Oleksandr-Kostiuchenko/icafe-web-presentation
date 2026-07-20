import Reveal from "./Reveal";

export default function Closing() {
  return (
    <section
      id="next"
      className="bg-night px-6 py-22 text-paper md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <p className="eyebrow text-bronze-light">Наступний крок</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-3 text-balance font-display text-[1.8rem] leading-[1.16] font-semibold md:text-[2.5rem]">
            Сайт уже працює.
            <br />
            Лишилось тільки{" "}
            <em className="text-bronze-light italic">подивитись</em>.
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[40rem] text-[1rem] leading-relaxed text-paper/70">
            Усе, що описано вище, це повністю готовий проєкт, який вже онлайн. Я
            можу внести будь-які потрібні для вас зміни або покращення на сайт.
            Пропоную коротку аудит-зустріч онлайн в Google Meet на 10–15 хвилин:
            покажу все наживо, відповім на запитання і безкоштовно розберу, що
            дасть найбільший ефект саме для iCafe.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="mt-8">
          <a
            href="https://icafe-web.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-bronze px-7 py-3.5 text-[13px] font-bold tracking-[0.06em] text-paper uppercase transition-colors duration-250 hover:bg-bronze-light"
          >
            Відкрити сайт iCafe
            <span className="transition-transform duration-250 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </Reveal>

        <Reveal
          delay={0.2}
          className="mt-11 text-[0.95rem] leading-loose text-paper/85"
        >
          <p className="font-display text-[1.15rem] font-semibold italic text-paper">
            Олександр Костюченко
          </p>
          <p>розробник проєкту iCafe Sotogrande</p>
          <p>20 липня 2026</p>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-16 text-center text-[12px] text-paper/40">
            iCafe Sotogrande · приватна презентація, підготовлена для Валентини
          </p>
        </Reveal>
      </div>
    </section>
  );
}
