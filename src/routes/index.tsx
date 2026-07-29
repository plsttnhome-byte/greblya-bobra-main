import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  Navigation,
  Clock,
  Users,
  Flame,
  Trees,
  Droplets,
  Utensils,
  Sparkles,
  Star,
  Car,
  Leaf,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { Lightbox } from "@/components/Lightbox";
import {
  PHONE_DISPLAY,
  TEL_LINK,
  TELEGRAM_LINK,
  MAP_LINK,
  ROUTE_LINK,
  MAP_EMBED,
} from "@/lib/contact";

const logoBeaver = { url: "/logo-beaver.png", alt: "Логотип Гребля Бобра" };
const lakePath = { url: "/5424883418631183514.jpg", alt: "Озеро" };
const gazeboLakeView = { url: "/5422820047622707406.jpg", alt: "Альтанка біля ставу" };
const gazeboTable = { url: "/5422820047622707398.jpg", alt: "Дерев'яний стіл" };
const deckView = { url: "/5422820047622707399.jpg", alt: "Вид з тераси" };
const greenZone = { url: "/5422820047622707400.jpg", alt: "Зелена зона" };
const mangalZone = { url: "/5422820047622707401.jpg", alt: "Мангальна зона" };
const grillClose = { url: "/5422820047622707402.jpg", alt: "Гриль близьким планом" };
const charcoalSet = { url: "/5422820047622707403.jpg", alt: "Вугілля та дрова" };
const twoGazebos = { url: "/5422820047622707408.jpg", alt: "Дві альтанки" };


const TITLE = "Альтанки «Гребля Бобра» — відпочинок біля ставу в с. Бобриця";
const DESCRIPTION =
  "Оренда затишних альтанок біля ставу в сосновому лісі, с. Бобриця під Києвом. 2000 грн за день, до 10–12 гостей, мангал, вугілля та шампури включені.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#home", label: "Головна" },
  { href: "#price", label: "Ціна та умови" },
  { href: "#gallery", label: "Галерея" },
  { href: "#location", label: "Переваги" },
  { href: "#map", label: "Карта та маршрут" },
  { href: "#reviews", label: "Відгуки" },
  { href: "#contacts", label: "Контакти" },
];

const GALLERY = [
  { url: gazeboLakeView.url, alt: "Вид на став із альтанки" },
  { url: twoGazebos.url, alt: "Дві великі альтанки на території" },
  { url: lakePath.url, alt: "Берег ставу та стежка вздовж води біля альтанок" },
  { url: gazeboTable.url, alt: "Дерев'яний стіл і лавки всередині альтанки" },
  { url: deckView.url, alt: "Простора тераса альтанки біля води" },
  { url: greenZone.url, alt: "Зелена зона з лавками" },
  { url: mangalZone.url, alt: "Мангальна зона біля ставу" },
  { url: grillClose.url, alt: "Великий мангал із решітками та дровами" },
  { url: charcoalSet.url, alt: "Вугілля, розпалювач і скатертина у комплекті" },
];


const INCLUDED = [
  {
    icon: Flame,
    title: "Вугілля та все для мангалу",
    text: "2,5 кг вугілля, решітка для мангалу та шампури — уже чекають на вас.",
  },
  {
    icon: Utensils,
    title: "Окрема мангальна зона",
    text: "Великі мангали та допоміжні столи, щоб готувати було зручно й безпечно.",
  },
  {
    icon: Sparkles,
    title: "Скатертина для столу",
    text: "Свіжа скатертина — стіл готовий до вашого частування.",
  },
  {
    icon: Droplets,
    title: "Туалет і умивальники",
    text: "Чистий туалет, умивальник для рук і овочів, роздільні баки для сміття.",
  },
  {
    icon: Trees,
    title: "Зелена зона з видом на став",
    text: "Лавки, затінок і безпечний простір, де діти можуть вільно гратися.",
  },
];

const ADVANTAGES = [
  { icon: ShieldCheck, text: "Закрита приватна територія — тільки ваша компанія" },
  { icon: Car, text: "Місце для паркування автомобілів поруч" },
  { icon: Leaf, text: "Тиша, свіже соснове повітря й жодного міського шуму" },
  { icon: Trees, text: "Гарно цілий рік — від весняної зелені до зимового спокою" },
];

const REVIEWS = [
  {
    name: "Олена",
    text: "Приїхали родиною з двома дітьми — все ідеально чисто, альтанка простора, а вид на став просто чарівний. Діти бігали по зеленій зоні, ми спокійно смажили шашлик.",
  },
  {
    name: "Андрій",
    text: "Господар дуже привітний, усе показав і підказав. Приємно здивувало, що вугілля та дрова вже були на місці — нічого возити з собою не треба.",
  },
  {
    name: "Марина",
    text: "Відзначали день народження компанією 11 осіб. Місця вистачило всім, мангальна зона зручна, туалет і умивальник чисті. Обов'язково повернемось влітку.",
  },
  {
    name: "Сергій",
    text: "Виїжджали з колегами на тімбілдинг. Тихо, красиво, поруч сосновий ліс. За 40 хвилин від Києва — і ти ніби у відпустці.",
  },
];

function CtaButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex flex-col gap-2 ${compact ? "" : "items-center sm:items-start"}`}>
      <div className={`flex flex-wrap items-center gap-3 ${compact ? "" : "justify-center sm:justify-start"}`}>
        {/* Кнопка бронювання: слово зверху, номер знизу всередині однієї кнопки */}
        <a
          href={TEL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 flex-col items-center justify-center rounded-2xl bg-primary px-6 py-2.5 text-primary-foreground shadow-soft hover:opacity-90 transition-opacity select-none touch-manipulation text-center"
          style={{ WebkitTapHighlightColor: "transparent" }}
        >
          <span className="flex items-center gap-1.5 text-sm font-bold leading-tight">
            <Phone className="h-3.5 w-3.5 shrink-0" />
            Забронювати
          </span>
          <span className="text-xs opacity-90 leading-tight mt-0.5">{PHONE_DISPLAY}</span>
        </a>

        {/* Кнопка Telegram */}
        <a
          href={TELEGRAM_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-soft transition-colors hover:bg-secondary select-none"
          style={{ WebkitTapHighlightColor: "transparent" }}
        >
          <MessageCircle className="h-4 w-4 text-sky-500" />
          Написати у Telegram
        </a>
      </div>

      {/* Маленький юзернейм під телеграмом */}
      <div className={`text-xs text-muted-foreground ${compact ? "" : "text-center sm:text-left"}`}>
        Або у Telegram: <span className="font-medium text-foreground">@PashaTimoshenok</span>
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-2 text-forest/60" aria-hidden="true">
      <span className="h-px w-16 bg-border" />
      <Trees className="h-4 w-4" />
      <Leaf className="h-4 w-4" />
      <Droplets className="h-4 w-4" />
      <span className="h-px w-16 bg-border" />
    </div>
  );
}

function Index() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 lg:flex lg:justify-between">
          <a href="#home" className="flex min-w-0 items-center gap-2">
            <img
              src={logoBeaver.url}
              alt="Логотип «Гребля Бобра» — бобер у каяку"
              className="h-11 w-11 shrink-0 rounded-2xl bg-cream object-contain p-1 shadow-soft sm:h-12 sm:w-12"
            />
            <span className="truncate font-display text-base font-bold text-foreground sm:text-lg">
              Гребля Бобра
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Кнопка "Забронювати" — ТІЛЬКИ для телефонів (на ПК прихована) */}
            <a
              href={TEL_LINK}
              aria-label="Забронювати за телефоном"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary p-2.5 text-sm font-bold text-primary-foreground shadow-soft sm:hidden touch-manipulation select-none"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              className="rounded-full border border-border p-2 lg:hidden"
              aria-label="Меню"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-border bg-background px-4 py-3 lg:hidden">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm font-semibold text-muted-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section id="home" className="relative flex min-h-[92vh] items-center pt-20">
          <img
            src={gazeboLakeView.url}
            alt="Дерев'яна альтанка з видом на став біля соснового лісу"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
          <div className="relative mx-auto w-full max-w-6xl px-4 py-16 text-center sm:text-left">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl font-bold leading-tight text-cream sm:text-5xl">
                Відпочинок біля озера в затишних альтанках серед соснового лісу
              </h1>
              <p className="mt-5 text-base text-cream/90 sm:text-lg">
                Усього за годину від Києва — тиша, повний мальовничий став, аромат сосен і великий
                дерев'яний стіл, за яким збирається вся родина.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-2 sm:justify-start">
                {[
                  { icon: MapPin, label: "с. Бобриця" },
                  { icon: Clock, label: "2000 грн / день" },
                  { icon: Users, label: "До 10–12 гостей" },
                ].map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 text-sm font-semibold text-foreground shadow-soft"
                  >
                    <b.icon className="h-4 w-4 text-primary" />
                    {b.label}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <CtaButtons />
              </div>
            </div>
          </div>
        </section>

        {/* Price */}
        <section id="price" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="rounded-4xl border border-border bg-card p-6 shadow-lift sm:p-10">
            <div className="grid gap-6 border-b border-border pb-8 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Оренда альтанки
                </p>
                <p className="font-display text-5xl font-bold text-primary sm:text-6xl">2000 грн</p>
                <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Clock className="h-4 w-4 text-forest" />з 10:00 до 22:00
                </p>
              </div>
              <p className="text-muted-foreground">
                На території дві великі альтанки, кожна вміщує до 10–12 гостей. Ви платите одну ціну
                за цілий день — без прихованих доплат за мангал, дрова чи прибирання.
              </p>
            </div>

            <h2 className="mt-8 font-display text-2xl font-bold sm:text-3xl">Все включено у вартість</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {INCLUDED.map((i) => (
                <li key={i.title} className="flex gap-4 rounded-3xl bg-secondary/60 p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest text-forest-foreground">
                    <i.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold">{i.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{i.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <CtaButtons compact />
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Gallery */}
        <section id="gallery" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Наші альтанки</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Живі фото з нашої території: альтанки зсередини й ззовні, мангальна зона, умивальники та
            краєвиди на став.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((img, i) => (
              <button
                key={img.url}
                onClick={() => setLightbox(i)}
                className="block w-full overflow-hidden rounded-3xl shadow-soft transition-transform hover:-translate-y-1"
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </button>
            ))}
          </div>

        </section>

        <SectionDivider />

        {/* Location */}
        <section id="location" className="bg-secondary/50 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">Переваги</h2>

              <p className="mt-4 text-muted-foreground">
                Ми знаходимось у селі Бобриця на Київщині — за кілька десятків хвилин від міста, але
                вже зовсім в іншому світі. Навколо сосновий ліс, а біля самих альтанок — повний
                спокійний став, у якому відображаються дерева й небо.
              </p>
              <p className="mt-3 text-muted-foreground">
                Тут добре і великою родиною з дітьми, і невеликою командою колег: достатньо місця за
                столом, безпечна зелена зона та жодного зайвого шуму. Ви просто приїжджаєте — а все
                для відпочинку вже підготовлено.
              </p>

              <ul className="mt-7 grid gap-3">
                {ADVANTAGES.map((a) => (
                  <li key={a.text} className="flex items-start gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-card text-forest shadow-soft">
                      <a.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold text-foreground">{a.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <img
                src={twoGazebos.url}
                alt="Дві дерев'яні альтанки на закритій території біля лісу"
                loading="lazy"
                className="h-64 w-full rounded-3xl object-cover shadow-lift"
              />
              <img
                src={deckView.url}
                alt="Тераса альтанки з краєвидом на став"
                loading="lazy"
                className="h-64 w-full rounded-3xl object-cover shadow-lift"
              />
            </div>
          </div>
        </section>


        {/* Map & route */}
        <section id="map" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Карта та маршрут</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Ми позначені на Google Картах як «Альтанки «Гребля Бобра»» — натисніть кнопку, і навігатор
            прокладе маршрут прямо до воріт комплексу.
          </p>

          <div className="mt-8 overflow-hidden rounded-4xl border border-border shadow-lift">
            <iframe
              title="Карта — точне розташування альтанок «Гребля Бобра»"
              src={MAP_EMBED}
              loading="lazy"
              className="h-80 w-full border-0 sm:h-[26rem]"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="flex flex-wrap gap-3 bg-card p-4">
              <a
                href={ROUTE_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-soft"
              >
                <Navigation className="h-4 w-4" />
                Прокласти маршрут
              </a>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-bold text-foreground"
              >
                <MapPin className="h-4 w-4 text-primary" />
                Відкрити точку на Google Картах
              </a>
            </div>
          </div>
        </section>



        {/* Reviews */}
        <section id="reviews" className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Відгуки наших гостей</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEWS.map((r) => (
              <article key={r.name} className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <div className="flex gap-1 text-ember" aria-label="Оцінка 5 з 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">«{r.text}»</p>
                <p className="mt-4 font-display text-sm font-bold text-foreground">{r.name}</p>
              </article>
            ))}
          </div>
        </section>

       {/* Contacts */}
      <section id="contacts" className="bg-forest py-16 text-forest-foreground sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            
            {/* Ліва колонка: Текст та кнопки */}
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">
                Контакти та бронювання
              </h2>
              <p className="mt-4 text-base text-forest-foreground/90 sm:text-lg">
                Зателефонуйте — і ми підкажемо вільні дати та все розкажемо про відпочинок.
              </p>

              <div className="mt-8">
                <a
                  href={TEL_LINK}
                  className="hidden sm:inline-flex items-center gap-3 rounded-3xl bg-cream px-7 py-4 font-display text-2xl font-bold text-foreground shadow-lift sm:text-3xl touch-manipulation select-none hover:opacity-95 transition-opacity"
                >
                  <Phone className="h-7 w-7 text-primary" />
                  {PHONE_DISPLAY}
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-4">

               {/* Telegram (на ПК виглядає широким, соковитим і вирівняним) */}
                <a
                  href={TELEGRAM_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground hover:opacity-90 transition-opacity shadow-soft"
                >
                  <MessageCircle className="h-5 w-5" />
                  Написати в Telegram
                </a>

                {/* Забронювати (видима ТІЛЬКИ на смартфоні, на ПК прихована) */}
                <a
                  href={TEL_LINK}
                  className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-6 py-3.5 text-base font-bold text-cream touch-manipulation select-none hover:bg-cream/10 transition-colors sm:hidden"
                >
                  <Phone className="h-5 w-5" />
                  Забронювати
                </a>
              </div>
            </div>

            {/* Права колонка: Інформаційний блок замість карти */}
            <div className="rounded-3xl border border-cream/20 bg-cream/10 p-8 shadow-lift sm:p-10 backdrop-blur-sm">
              <h3 className="font-display text-2xl font-bold text-cream">
                Деталі візиту
              </h3>
              
              <dl className="mt-6 grid gap-6 text-base sm:text-lg">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-cream/20 p-3 text-cream shrink-0">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <dt className="font-bold text-cream">Графік роботи:</dt>
                    <dd className="mt-1 text-forest-foreground/90">10:00 – 22:00 щодня</dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-cream/20 p-3 text-cream shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <dt className="font-bold text-cream">Адреса:</dt>
                    <dd className="mt-1 text-forest-foreground/90">с. Бобриця, Київська область</dd>
                  </div>
                </div>
              </dl>

              {/* Кнопка прокладання маршруту в Google Maps */}
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=%D0%93%D1%80%D0%B5%D0%B1%D0%BB%D1%8F+%D0%91%D0%BE%D0%B1%D1%80%D0%B0+%D0%91%D0%BE%D0%B1%D1%80%D0%B8%D1%86%D1%8F"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-cream px-5 py-4 text-center font-display text-base font-bold text-foreground shadow-lift hover:bg-cream/90 transition-colors select-none touch-manipulation"
              >
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Прокласти маршрут на Google Картах</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      </main>

      <footer className="bg-foreground py-6 text-center text-sm text-cream/80">
        © {new Date().getFullYear()} Альтанки «Гребля Бобра», с. Бобриця
      </footer>

      <Lightbox images={GALLERY} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />
    </div>
  );
}
