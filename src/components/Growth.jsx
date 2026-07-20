import Reveal from "./Reveal";
import Exhibit from "./Exhibit";
import galleryShot from "../assets/images/new-site-gallery.jpg";

const bullets = [
  {
    strong: "Три мови на сайті",
    rest: " (EN / ES / FR) - заклад приймає гостей з усього світу, і мовний бар'єр більше не привід піти в сусіднє кафе.",
  },
  {
    strong: "Вечори під зорями",
    rest: " як окрема пропозиція - на старому сайті цього не було зовсім, хоча це привід прийти ввечері й замовити більше, ніж каву.",
  },
  {
    strong: "Сторінка тортів на замовлення",
    rest: " - прямий допродаж для гостей, які прийшли просто на сніданок чи каву.",
  },
  {
    strong: "Українська кухня окремою сторінкою",
    rest: " - привертає аудиторію, яка зараз цілеспрямовано шукає такі місця в Іспанії.",
  },
  {
    strong: "Справжні фото й чіткі описи",
    rest: " те, що впливає, чи знайдуть вас у Google взагалі.",
  },
];

export default function Growth() {
  return (
    <section id="growth" className="bg-stone px-6 py-22 md:px-10 md:py-32">
      <div className="mx-auto max-w-[64rem]">
        <div className="mb-12 md:mb-14">
          <Reveal>
            <p className="eyebrow text-bronze">Ще один шар цінності</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-3 text-balance font-display text-[1.8rem] leading-[1.16] font-semibold text-ink md:text-[2.5rem]">
              Не тільки утримати - а й{" "}
              <em className="text-bronze italic">привабити нових</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[38rem] text-[1.05rem] leading-relaxed text-ink-soft md:text-[1.2rem]">
              Кілька речей, які раніше на сайті не працювали на бізнес взагалі,
              а тепер працюють щодня.
            </p>
          </Reveal>
        </div>

        <Reveal className="max-w-[40rem]">
          <Exhibit
            url="icafe-web.vercel.app/#gallery"
            href="https://icafe-web.vercel.app/#gallery"
            image={galleryShot}
            alt="Галерея реальних фото страв і закладу на новому сайті"
            caption="Живі фото страв і закладу - не стокові зображення й не файли на кшталт «IMG_4370»."
          />
        </Reveal>

        <div className="mt-10 flex max-w-[42rem] flex-col gap-4">
          {bullets.map((b, i) => (
            <Reveal
              key={b.strong}
              delay={0.05 * i}
              className="flex items-start gap-3.5"
            >
              <span className="mt-[0.55em] h-[7px] w-[7px] shrink-0 rotate-45 bg-bronze" />
              <p className="text-[15px] leading-relaxed text-ink-soft">
                <strong className="font-bold text-ink">{b.strong}</strong>
                {b.rest}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
