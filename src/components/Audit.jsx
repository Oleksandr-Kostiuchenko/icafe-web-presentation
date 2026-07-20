import Reveal from "./Reveal";
import Exhibit from "./Exhibit";
import Ledger from "./Ledger";
import oldHero from "../assets/images/old-site-hero.jpg";
import newHero from "../assets/images/new-site-hero.jpg";

export default function Audit() {
  return (
    <section id="audit" className="bg-paper px-6 py-22 md:px-10 md:py-32">
      <div className="mx-auto max-w-[64rem]">
        <div className="mb-14 md:mb-16">
          <Reveal>
            <p className="eyebrow text-bronze">Аудит</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-3 text-balance font-display text-[1.8rem] leading-[1.16] font-semibold text-ink md:text-[2.5rem]">
              Що насправді бачать ваші гості
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[38rem] text-[1.05rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
              Порівняння не на словах - обидва сайти зараз онлайн. Ліворуч те,
              що гості бачать сьогодні. Праворуч - що вже готове й працює.
            </p>
          </Reveal>
        </div>

        <Reveal className="grid grid-cols-1 gap-9 md:grid-cols-2">
          <Exhibit
            tag="Зараз"
            old
            url="icafesotogrande.com/es"
            image={oldHero}
            alt="Поточний сайт iCafe Sotogrande - головна сторінка на Wix"
            caption="Поточний сайт, скріншот 20.07.2026."
          />
          <Exhibit
            tag="Стане"
            url="icafe-web.vercel.app"
            href="https://icafe-web.vercel.app/"
            image={newHero}
            alt="Новий сайт iCafe Sotogrande - головна сторінка"
            caption="Новий сайт - вже онлайн, не макет."
          />
        </Reveal>

        <Ledger />
      </div>
    </section>
  );
}
