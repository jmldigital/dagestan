import { useState, useRef, useEffect } from 'react'
import './landing.css'
import { Globe } from './Globe'
import mountains from './media/mountains.webp'
import digital from './media/tech-0.webp'
import production from './media/tech-1.webp'
import biotech from './media/tech-2.webp'
import energy from './media/tech-3.webp'
import agriculture from './media/tech-4.webp'
import transport from './media/tech-5.webp'

const sectors = [
  [
    'Цифровые технологии',
    'Искусственный интеллект, робототехника, программное обеспечение, интернет вещей и технологии умных городов.',
    digital,
  ],
  [
    'Производство и электроника',
    'Высокотехнологичное производство, полупроводники и квантовые технологии.',
    production,
  ],
  [
    'Биотехнологии и медицина',
    'Биотехнологии, включая синтетическую биологию, и медицинские технологии.',
    biotech,
  ],
  [
    'Новая энергетика',
    'Новая энергетика, в том числе водородная, и технологии устойчивого развития.',
    energy,
  ],
  ['AgriTech и FoodTech', 'Технологии для сельского хозяйства и пищевой промышленности.', agriculture],
  [
    'Транспорт, космос и океан',
    'Умный транспорт, коммерческие аэрокосмические и глубоководные технологии.',
    transport,
  ],
]

const slides = [
  'Почему продукт нужен сейчас и как меняется спрос в Китае и мире',
  'Проблема клиента, продукт и бизнес-модель',
  'Технология, отличия от аналогов и результаты испытаний',
  'Рынок Китая, конкуренты и первые клиенты',
  'Команда — опыт основателей, роли и компетенции',
  'Динамика продаж, затраты, инвестиции и прогноз',
  'План реализации, ресурсы и ожидаемые результаты',
  'Как вы планируете выйти на рынок Китая, какие партнёры и поддержка нужны',
]
const links = [
  ['sectors', 'Направления'],
  ['support', 'Меры поддержки'],
  ['steps', 'Как участвовать'],
]

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d={down ? 'M12 3v18m-7-7 7 7 7-7' : 'M5 19 19 5M5 5h14v14'} />
    </svg>
  )
}

function Brands() {
  return (
    <a
      className="brands"
      href="#top"
      aria-label="Министерство экономики и территориального развития Республики Дагестан и Сколково — в начало"
    >
      <img src="/rd.png" alt="" width="44" height="46" />
      <span>
        Министерство экономики
        <br />и территориального развития
        <br />
        Республики Дагестан
      </span>
      <i />
      <img src="/sk.png" alt="Сколково" width="119" height="33" />
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const head = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (!head.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [open])
  return (
    <header
      className={'masthead' + (open ? ' expanded' : '')}
      ref={head}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(false)
      }}
    >
      <Brands />
      <nav id="nav" className={open ? 'open' : ''}>
        {links.map(([id, text]) => (
          <a key={id} href={'#' + id}>
            {text}
          </a>
        ))}
        <a className="compact" href="#apply">
          К заявке <Arrow />
        </a>
      </nav>
      <a className="btn outline glass" href="#apply">
        К заявке <Arrow />
      </a>
      <button
        className="menu"
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-controls="nav"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
      </button>
    </header>
  )
}

const facts = [
  ['Приём заявок', 'До 1 апреля 2027 года', 'M4 5h20v20H4zM4 11h20M9 2v6m10-6v6M8 16h3m4 0h5M8 20h6'],
  [
    'Рекомендуемая стадия',
    'Прототип или готовый продукт',
    'M14 2 25 8v12l-11 6-11-6V8zM3 8l11 6 11-6m-11 6v12M8 5l11 6v5',
  ],
  ['Что потребуется', 'ИНН, контакты и презентация', 'M5 2h12l6 6v18H5zM17 2v7h6M9 13h10M9 17h10M9 21h7'],
]

function Hero() {
  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="label">Отбор технологических проектов</div>
          <h1>
            Из Дагестана
            <br />
            на рынок Китая
          </h1>
          <p>
            Ищете заказчика или партнёра в Китае? Вместе с представительством Фонда «Сколково» в КНР оценим
            перспективы вашей разработки.
          </p>
          <div className="actions">
            <a href="#apply" className="btn">
              Подготовить заявку <Arrow />
            </a>
            <a href="#sectors">
              Подробнее <Arrow down />
            </a>
          </div>
        </div>
        <Globe />
      </section>
      <div className="facts">
        <dl>
          {facts.map(([label, info, d]) => (
            <div className="glass" key={label}>
              <dt>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={d} />
                </svg>
                {label}
              </dt>
              <dd>{info}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}

function Quote() {
  return (
    <section id="about" className="quote glass">
      <img
        className="portrait"
        loading="lazy"
        src={mountains}
        width="1849"
        height="851"
        alt="Магомед Рамазанов"
      />
      <figure>
        <div className="mark" aria-hidden="true">
          “
        </div>
        <blockquote>
          <p>
            Мы должны быть <em>полезны для бизнеса</em> в первую очередь.
          </p>
          <p>
            Наша цель — создание таких условий, при которых честно работающие предприниматели чувствовали бы
            поддержку со стороны государства.
          </p>
        </blockquote>
        <figcaption>
          <strong>Магомед Рамазанов</strong>Председатель Правительства Республики Дагестан
        </figcaption>
      </figure>
    </section>
  )
}

const benefits = [
  ['Содействие в привлечении инвестиций', 'M3 19 10 12l4 4L25 5M16 5h9v9'],
  ['Помощь в открытии представительства в Китае', 'M3 25h23M6 25V6l10-3v22m0-14h7v14M10 10h2m-2 5h2m-2 5h2'],
  ['Бизнес-миссии в Китай', 'M3 13 24 4l-8 21-4-9-9-3Zm9 3L24 4'],
  ['Бесплатное участие в выставках', 'M3 6h22v15H3zM14 21v5M9 26h10M7 16l5-5 4 4 5-5'],
]

function Support() {
  return (
    <section id="support" className="support">
      <div className="inner">
        <div className="label">Возможности</div>
        <h2>Поддержка китайских партнёров</h2>
        <div className="fund">
          <div className="glass">
            <h3>Грантовая поддержка</h3>
            <div className="amount">до 25 млн ₽</div>
            <p>Вид и размер поддержки зависят от результатов отбора и условий программы.</p>
          </div>
          <ul>
            {benefits.map(([label, icon]) => (
              <li key={label}>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 28 28"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Sectors() {
  const [selected, select] = useState(0)
  const start = useRef([0, 0])
  const stage = useRef<HTMLDivElement>(null)
  function showSector(index: number) {
    select(index)
    if (matchMedia('(max-width: 760px)').matches) {
      stage.current?.scrollIntoView({ block: 'start' })
    }
  }
  const shift = (step: number) => select((i) => (i + step + sectors.length) % sectors.length)
  return (
    <section id="sectors" className="sectors inner">
      <div className="section-head">
        <div>
          <div className="label">Кому подходит</div>
          <h2>Направления отбора</h2>
        </div>
        <p className="lead">
          Приглашаем команды из Дагестана с разработками в одном из шести направлений. Рекомендуемая стадия —
          работающий прототип или готовый продукт (TRL 5–6 и выше).
        </p>
      </div>
      <div className="chooser">
        <div className="choices" role="group" aria-label="Выберите направление">
          {sectors.map(([title], i) => (
            <button
              key={title}
              aria-pressed={i === selected}
              aria-controls="selected-sector"
              onClick={() => showSector(i)}
            >
              <span>0{i + 1}</span>
              {title}
              <Arrow />
            </button>
          ))}
        </div>
        <div
          ref={stage}
          className="showcase glass"
          id="selected-sector"
          aria-live="polite"
          aria-atomic="true"
          onTouchStart={(e) => {
            start.current = [e.touches[0].clientX, e.touches[0].clientY]
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - start.current[0]
            if (
              Math.abs(dx) > 50 &&
              Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.current[1]) * 1.5
            )
              shift(dx < 0 ? 1 : -1)
          }}
        >
          <img key={selected} src={sectors[selected][2]} alt="" loading="lazy" width="512" height="512" />
          <h3>{sectors[selected][0]}</h3>
          <p>{sectors[selected][1]}</p>
          <div className="controls">
            <button type="button" aria-label="Предыдущее направление" onClick={() => shift(-1)}>
              <Arrow down />
            </button>
            <span>
              0{selected + 1} <i>/</i> 06
            </span>
            <button type="button" aria-label="Следующее направление" onClick={() => shift(1)}>
              <Arrow down />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Steps() {
  return (
    <section id="steps" className="steps inner">
      <div className="label">Порядок отбора</div>
      <h2>Как участвовать</h2>
      <div className="timeline">
        <article className="glass">
          <span>01</span>
          <h3>Подготовьте презентацию</h3>
          <p>Покажите, какую задачу решает продукт, кто им пользуется и что вы уже проверили.</p>
        </article>
        <article className="glass">
          <span>02</span>
          <h3>Оставьте заявку</h3>
          <p>Укажите контакты и ИНН организации, приложите презентацию проекта.</p>
        </article>
        <article className="glass">
          <span>03</span>
          <h3>Оценка проекта</h3>
          <p>Эксперты рассмотрят проект и оценят его потенциал для выхода на китайский рынок.</p>
        </article>
      </div>
      <details className="glass">
        <summary>Что включить в презентацию</summary>
        <ol>
          {slides.map((x, i) => (
            <li key={x}>
              <span>0{i + 1}</span>
              {i === 4 || i === 7 ? <strong>{x}</strong> : x}
            </li>
          ))}
        </ol>
      </details>
    </section>
  )
}

function Application() {
  const [file, setFile] = useState('')
  const [preview, setPreview] = useState(false)
  return (
    <section className="application" id="apply">
      <div className="apply-info">
        <div className="label">До 1 апреля 2027 года</div>
        <h2>
          Заявка <br />
          на участие
        </h2>
        <p>
          Демонстрационная форма. Можно проверить заполнение полей и прикрепить презентацию. Данные остаются в
          вашем браузере.
        </p>
      </div>
      <form
        className="glass"
        onSubmit={(e) => {
          e.preventDefault()
          setPreview(true)
        }}
        onChange={() => setPreview(false)}
      >
        <label>
          ФИО
          <input autoComplete="name" required pattern=".*\S.*" placeholder="Фамилия, имя и отчество" />
        </label>
        <div className="pair">
          <label>
            Телефон
            <input
              type="tel"
              autoComplete="tel"
              pattern="[+]?[0-9 \(\)\-]{10,20}"
              title="Укажите номер с кодом страны"
              required
              placeholder="+7 900 000-00-00"
            />
          </label>
          <label>
            Электронная почта
            <input type="email" autoComplete="email" required placeholder="name@company.ru" />
          </label>
        </div>
        <label>
          ИНН организации
          <input
            required
            inputMode="numeric"
            pattern="[0-9]{10}|[0-9]{12}"
            placeholder="10 или 12 цифр"
            title="Введите 10 или 12 цифр"
          />
        </label>
        <label className="upload">
          <span>{file || 'Прикрепить презентацию'}</span>
          <b>{file ? 'Заменить' : 'PDF, PPT, PPTX　＋'}</b>
          <input
            aria-label="Презентация"
            required
            type="file"
            accept=".pdf,.ppt,.pptx"
            onChange={(e) => {
              const name = e.target.files?.[0]?.name || ''
              e.target.setCustomValidity(
                name && !/\.(pdf|pptx?)$/i.test(name) ? 'Выберите PDF, PPT или PPTX' : '',
              )
              setFile(name)
            }}
          />
        </label>
        <button className="btn">
          Проверить заявку <Arrow />
        </button>
        {preview && (
          <p role="status">Обязательные поля заполнены. В демонстрационной версии отправка отключена.</p>
        )}
      </form>
    </section>
  )
}

function moveHighlight(event: React.PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return
  const panel = (event.target as Element).closest<HTMLElement>('.glass')
  if (!panel) return
  const { left, top } = panel.getBoundingClientRect()
  panel.style.setProperty('--glint', `${event.clientX - left}px ${event.clientY - top}px`)
}

export function Landing() {
  return (
    <>
      <main id="top" onPointerMove={moveHighlight}>
        <div className="opening">
          <Header />
          <Hero />
        </div>
        <Sectors />
        <Quote />
        <Support />
        <Steps />
        <Application />
      </main>
      <footer>
        <Brands />
        <a className="credits" href="/credits.txt">
          Источники графики
        </a>
        <a href="#top">Наверх ↑</a>
      </footer>
    </>
  )
}
