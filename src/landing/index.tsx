import { useState, useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { Clocks, HeroFilm } from './HeroFilm'

import skyline from './media/beijing.webp'
import digital from './media/sector-0.webp'
import production from './media/sector-1.webp'
import biotech from './media/sector-2.webp'
import energy from './media/sector-3.webp'
import agriculture from './media/sector-4.webp'
import transport from './media/sector-5.webp'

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
  'Почему сейчас — тренды и спрос в Китае и мире',
  'Проблема клиента, продукт и бизнес-модель',
  'Технология, отличия от аналогов и результаты испытаний',
  'Рынок Китая, конкуренты и первые клиенты',
  'Команда — опыт основателей, роли и компетенции',
  'Динамика продаж, затраты, инвестиции и прогноз',
  'План реализации, ресурсы и ожидаемые результаты',
  'Выход в Китай — регион, партнёры, сроки и необходимая поддержка',
]
const links = [
  ['about', 'О программе'],
  ['support', 'Поддержка'],
  ['sectors', 'Направления'],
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
      className={'glass masthead' + (open ? ' expanded' : '')}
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
          Подать заявку <Arrow />
        </a>
      </nav>
      <a className="btn dark" href="#apply">
        Подать заявку <Arrow />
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

function Knot() {
  return (
    <svg className="knot" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="silk" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#f00b2d" />
          <stop offset=".26" stopColor="#ff4752" />
          <stop offset=".5" stopColor="#ad001c" />
          <stop offset=".78" stopColor="#ff2636" />
          <stop offset="1" stopColor="#dc0017" />
        </linearGradient>
      </defs>
      <path d="M6 21 21 6Q53 41 94 79L79 94Q43 53 6 21Z" fill="url(#silk)" />
      <path d="M6 79Q49 44 79 6L94 21Q56 52 21 94Z" fill="url(#silk)" />
    </svg>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <HeroFilm />
      <div className="intro">
        <div className="deadline glass">
          <i />
          Приём заявок до 1 апреля 2027 года
        </div>
        <h1 aria-label="Дагестан × Китай">
          Дагестан
          <Knot />
          Китай
        </h1>
        <p>
          Вместе с представительством «Сколково» в КНР отбираем технологические проекты для выхода на рынок
          Китая
        </p>
        <div className="actions">
          <a className="btn" href="#apply">
            Подать заявку <Arrow />
          </a>
          <a className="btn secondary glass" href="#about">
            О программе <Arrow down />
          </a>
        </div>
      </div>
      <Clocks />
    </section>
  )
}

function Quote() {
  return (
    <section id="about" className="quote inner">
      <div className="portrait">
        <img loading="lazy" src="/portrait.webp" alt="Магомед Рамазанов" width="297" height="395" />
      </div>
      <div>
        <svg className="mark" aria-hidden="true" viewBox="0 0 72 48" fill="currentColor">
          <path d="M0 46V30Q0 6 28 1v10q-14 4-14 13h16v22ZM39 46V30Q39 6 67 1v10q-14 4-14 13h16v22Z" />
        </svg>
        <blockquote>
          Мы должны быть полезны для бизнеса в первую очередь. Наша цель — создание таких условий, при которых
          честно работающие предприниматели чувствовали бы поддержку со стороны государства.
        </blockquote>
        <strong>Магомед Рамазанов</strong>
        <p>Председатель Правительства Республики Дагестан</p>
      </div>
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
    <section id="support" className="support scene">
      <img alt="" className="skyline" src={skyline} loading="lazy" width="1672" height="941" />
      <div className="support-copy">
        <h2>
          Поддержка
          <br />
          <strong>китайских партнёров</strong>
        </h2>
        <div className="fund glass">
          <div className="amount">до 25 млн ₽</div>
          <h3>Грантовая поддержка</h3>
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
          <p>Меры поддержки зависят от условий программы и результатов отбора.</p>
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
      <h2>
        Приоритетные <strong>направления</strong>
      </h2>
      <p className="lead">
        Рекомендуемый уровень готовности — TRL 5–6 и выше. У команды уже есть прототип или идут первые
        испытания.
      </p>
      <div className="chooser glass">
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
          className="showcase"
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
      <h2>
        Как <strong>участвовать</strong>
      </h2>
      <div className="timeline">
        <article>
          <span>01</span>
          <h3>Подготовьте презентацию</h3>
          <p>Коротко расскажите о проекте, команде и планах выхода на рынок Китая.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Оставьте заявку</h3>
          <p>Укажите контакты и ИНН организации, приложите презентацию проекта.</p>
        </article>
        <article>
          <span>03</span>
          <h3>Пройдите отбор</h3>
          <p>Эксперты рассмотрят проект и оценят его потенциал для выхода на китайский рынок.</p>
        </article>
      </div>
      <details className="glass">
        <summary>Структура презентации</summary>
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
    <section className="application scene" id="apply">
      <div className="apply-info">
        <div className="deadline glass">
          <i />
          До 1 апреля 2027 года
        </div>
        <h2>
          Заявка <br />
          <strong>на участие</strong>
        </h2>
        <p>Это локальный макет. Данные и файл остаются в браузере и никуда не отправляются.</p>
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

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Quote />
        <Support />
        <Sectors />
        <Steps />
        <Application />
      </main>
      <footer>
        <Brands />
        <a href="#top">Наверх ↑</a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
