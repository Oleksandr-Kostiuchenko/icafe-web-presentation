import { motion, useReducedMotion } from "framer-motion";

const rows = [
  {
    title: "Замовлення додому",
    old: "Кнопки замовлення чи доставки немає взагалі. Про Sotoeats - жодної згадки.",
    new: "«ORDER ONLINE» веде напряму в Sotoeats - на видному місці, двічі на сторінці.",
  },
  {
    title: "Зв'язок із кафе",
    old: "Форма «Є питання?» - взагалі не функціональна. Гість пише, а повідомлення нікуди не доходить.",
    new: "Бронювання й AI-консультант прямо на сайті - легкий доступ до всієї інформації для залучення клієнтів.",
  },
  {
    title: "Бронювання столика",
    old: "Кнопка веде на TheFork у новій вкладці - гість іде з сайту й може не повернутися.",
    new: "Вікно бронювання спливає поверх сайту. Гість нікуди не йде - і повертається до перегляду за секунду.",
  },
  {
    title: "Довіра нових гостей",
    old: "Жодного відгуку чи рейтингу на сайті.",
    new: "Реальні відгуки з Google Maps - прямо на сайті, з іменами й оцінками. Нові гості бачать соціальний доказ одразу.",
  },
  {
    title: "Враження від бренду",
    old: "Просто шаблонний конструкторний сайт - один із мільйонів на Wix, нічим не відрізняється.",
    new: "Брендовий дизайн у кольорах і настрої iCafe - те, що робить заклад впізнаваним і унікальним з першого погляду. Привертає нових гостей і продає заклад ще до того, як вони переступили поріг.",
  },
  {
    title: "Що робить iCafe особливим",
    old: "Колекція метеоритів, зуб мегалодона, вечори під зорями - на старому сайті це НЕ виділено.",
    new: "Окремі, красиво оформлені розділи саме про це - те, заради чого варто приїхати саме до вас. Продає заклад більше, ніж просто «типічний кафе».",
  },
];

function Row({ row, index }) {
  const reduce = useReducedMotion();
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      className="grid grid-cols-1 items-start gap-0 border-t border-ink/10 py-6 first:border-t-0 md:grid-cols-[1fr_60px_1fr] md:py-7"
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.06, 0.3),
      }}
    >
      <div className="px-0 md:px-6 md:text-right">
        <div className="font-display text-[1.05rem] italic font-semibold text-ink before:mb-1 before:block before:font-text before:text-[11px] before:font-bold before:not-italic before:uppercase before:tracking-[0.12em] before:text-ink-soft/70 before:content-['Зараз'] md:before:content-none">
          {row.title}
        </div>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft/75">
          {row.old}
        </p>
      </div>

      <div className="hidden items-start justify-center md:flex">
        <span className="relative z-10 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-bronze/35 bg-paper text-[11px] font-bold text-bronze">
          {num}
        </span>
      </div>

      <div className="mt-4 border-t border-dashed border-ink/10 px-0 pt-4 md:mt-0 md:border-t-0 md:px-6 md:pt-0">
        <div className="font-display text-[1.05rem] italic font-semibold text-ink before:mb-1 before:block before:font-text before:text-[11px] before:font-bold before:not-italic before:uppercase before:tracking-[0.12em] before:text-bronze before:content-['Стане'] md:before:content-none">
          {row.title}
        </div>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-soft">
          {row.new}
        </p>
      </div>
    </motion.div>
  );
}

export default function Ledger() {
  return (
    <div className="relative mt-4">
      <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-bronze/25 md:block" />

      <div className="hidden grid-cols-[1fr_60px_1fr] border-b border-ink/10 pb-4 md:grid">
        <div className="px-6 text-right text-[11px] font-bold uppercase tracking-[0.13em] text-ink-soft/70">
          Зараз
        </div>
        <div />
        <div className="px-6 text-[11px] font-bold uppercase tracking-[0.13em] text-bronze">
          Стане
        </div>
      </div>

      {rows.map((row, i) => (
        <Row key={row.title} row={row} index={i} />
      ))}
    </div>
  );
}
