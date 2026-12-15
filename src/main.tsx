import { createRoot } from 'react-dom/client'
import './style.css'

function Welcome() {
  return (
    <main>
      <header>ДАГЕСТАН <span>СЕВЕРНЫЙ КАВКАЗ</span></header>
      <h1>Привет, Дагестан!</h1>
      <div className="sun" />
      <svg viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#d47a52" d="M0 81 72 105 165 67 310 168 435 136 551 190 724 115 810 137 1086 38 1200 64V400H0Z"/>
        <path fill="#93483d" d="M0 180 190 128 228 146 293 130 518 255 686 195 715 207 932 122 991 137 1200 75V400H0Z"/>
        <path fill="#503539" d="M0 121 131 166 171 162 356 247 515 272 732 242 907 193 996 204 1200 139V400H0Z"/>
        <path fill="#22282b" d="M0 208 107 216 293 283 540 310 738 337 911 280 954 284 1200 210V400H0Z"/>
      </svg>
      <footer>Сайт в разработке</footer>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<Welcome />)
