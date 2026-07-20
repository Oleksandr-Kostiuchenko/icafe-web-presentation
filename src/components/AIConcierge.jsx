import Reveal from "./Reveal";
import Exhibit from "./Exhibit";
import chatShot from "../assets/images/new-site-chat.jpg";
import chatBookingShot from "../assets/images/new-site-chat-booking.jpg";

const capabilities = [
  {
    strong: "Працює цілодобово, 365 днів на рік",
    rest: " - включно з ніччю та вихідними 24/7",
  },
  {
    strong: "Знає все про заклад:",
    rest: " меню, години, адресу, вечори під зорями, куточок Lego, політику щодо собак.",
  },
  {
    strong: "Відповідає мовою гостя автоматично",
    rest: " - англійською, іспанською чи французькою, без жодних налаштувань.",
  },
  {
    strong: "Помічає намір забронювати столик",
    rest: " і одразу показує кнопку - той самий TheFork, в один клік.",
  },
  {
    strong: "База знань - звичайний Google-документ.",
    rest: " Легке редагування та оновлення актуальної інформації про заклад -  Змінили години роботи чи додали новий десерт - асистент дізнається сам, без розробника.",
  },
];

export default function AIConcierge() {
  return (
    <section
      id="ai"
      className="bg-anthracite px-6 py-22 text-paper md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[46rem]">
        <Reveal>
          <p className="eyebrow text-bronze-light">Нове · працює вже зараз</p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="mt-3 text-balance font-display text-[1.8rem] leading-[1.16] font-semibold md:text-[2.5rem]">
            AI-консультант, який{" "}
            <em className="text-bronze-light italic">ніколи не спить</em>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-5 max-w-[38rem] text-[1.05rem] leading-relaxed text-paper/70 md:text-[1.2rem]">
            Поки ви вдома, на кухні чи просто відпочиваєте - гість завжди може
            написати. Тепер на це відповідають автоматично за секунди, а не
            наступного ранку.
          </p>
        </Reveal>

        <Reveal delay={0.18} className="mt-12">
          <Exhibit
            dark
            url="icafe-web.vercel.app"
            href="https://icafe-web.vercel.app/"
            image={chatShot}
            alt="AI-консультант iCafe відповідає на реальне запитання гостя"
            caption="Реальний діалог, записаний під час підготовки цієї презентації - без монтажу."
          />
        </Reveal>

        <Reveal
          delay={0.22}
          className="mt-6 flex max-w-[30rem] flex-col gap-2.5"
        >
          <div className="self-end rounded-2xl rounded-br-sm bg-paper px-4 py-2.5 text-[14.5px] leading-relaxed text-ink">
            Are you open Saturday and are you dog-friendly?
          </div>
          <div className="self-start rounded-2xl rounded-bl-sm border border-paper/15 bg-paper/8 px-4 py-2.5 text-[14.5px] leading-relaxed text-paper/90">
            Yes, we are open on Saturday from 10:00 to 19:00. As for dogs, we
            welcome well-behaved dogs in our café! Feel free to bring your furry
            friend along.
          </div>
        </Reveal>

        <Reveal delay={0.26}>
          <p className="mt-6 max-w-[38rem] border-l-2 border-bronze-light pl-4 text-[13.5px] leading-relaxed text-paper/55">
            Переклад: «Ви відкриті в суботу і чи можна з собакою?» - «Так, ми
            відкриті в суботу з 10:00 до 19:00. Щодо собак - ми раді вихованим
            песикам у нашому кафе!»
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-10 mb-2 text-[11px] font-bold tracking-[0.12em] text-bronze-light uppercase">
            Меню й алергії · іспанською
          </p>
          <div className="flex max-w-[30rem] flex-col gap-2.5">
            <div className="self-end rounded-2xl rounded-br-sm bg-paper px-4 py-2.5 text-[14.5px] leading-relaxed text-ink">
              ¿Tienen opciones veganas o sin gluten en el menú?
            </div>
            <div className="self-start rounded-2xl rounded-bl-sm border border-paper/15 bg-paper/8 px-4 py-2.5 text-[14.5px] leading-relaxed text-paper/90">
              Sí, tenemos opciones veganas y sin gluten en el menú. Por
              ejemplo, nuestros Syrnyky (Panqueques Ucranianos) son sin
              gluten. Además, ofrecemos un Buddha Bowl Vegana y varios otros
              platos que pueden ser adaptados. Si necesitas más información,
              no dudes en preguntar.
            </div>
          </div>
          <p className="mt-3 max-w-[38rem] border-l-2 border-bronze-light pl-4 text-[13.5px] leading-relaxed text-paper/55">
            Переклад: «Чи є у вас веганські або безглютенові страви?» - «Так,
            є. Наприклад, наші сирники - без глютену, а ще є веганський Buddha
            Bowl і кілька інших страв, які можна адаптувати.»
          </p>
        </Reveal>

        <Reveal delay={0.34}>
          <p className="mt-10 mb-2 text-[11px] font-bold tracking-[0.12em] text-bronze-light uppercase">
            Намір забронювати · українською
          </p>
          <div className="flex max-w-[30rem] flex-col gap-2.5">
            <div className="self-end rounded-2xl rounded-br-sm bg-paper px-4 py-2.5 text-[14.5px] leading-relaxed text-ink">
              Можна забронювати столик на 4 особи в п'ятницю ввечері?
            </div>
            <div className="self-start rounded-2xl rounded-bl-sm border border-paper/15 bg-paper/8 px-4 py-2.5 text-[14.5px] leading-relaxed text-paper/90">
              Будь ласка, виберіть дату та кількість гостей для бронювання
              столика.
            </div>
          </div>
          <p className="mt-3 max-w-[38rem] border-l-2 border-bronze-light pl-4 text-[13.5px] leading-relaxed text-paper/55">
            Асистент одразу розпізнав намір і показав кнопку «BOOK A TABLE»
            просто в чаті - без жодних додаткових кроків.
          </p>
        </Reveal>

        <Reveal delay={0.38} className="mt-7 max-w-[30rem]">
          <Exhibit
            dark
            image={chatBookingShot}
            alt="Кнопка бронювання, яка з'явилась прямо в чаті після українського запитання"
            caption="Той самий чат - кнопка бронювання з'являється прямо в діалозі, без переходу на іншу сторінку."
          />
        </Reveal>

        <div className="mt-11 flex flex-col gap-4">
          {capabilities.map((c, i) => (
            <Reveal
              key={c.strong}
              delay={0.05 * i}
              className="flex items-start gap-3.5"
            >
              <span className="mt-[0.55em] h-[7px] w-[7px] shrink-0 rotate-45 bg-bronze-light" />
              <p className="text-[15px] leading-relaxed text-paper/75">
                <strong className="font-bold text-paper">{c.strong}</strong>
                {c.rest}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
