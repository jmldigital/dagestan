import { useEffect, useRef, useState } from 'react'

import wideFilm from './media/route-wide.mp4'
import tallFilm from './media/route-tall.mp4'
import widePoster from './media/route-wide.webp'
import tallPoster from './media/route-tall.webp'

type NetworkInfo = { saveData?: boolean; effectiveType?: string }
const portrait = '(max-width: 760px)'

function autoMotion() {
  const net = (navigator as Navigator & { connection?: NetworkInfo }).connection
  return (
    !matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !net?.saveData &&
    !net?.effectiveType?.includes('2g')
  )
}

export function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const progress = useRef<SVGCircleElement>(null)
  const [tall, setTall] = useState(() => matchMedia(portrait).matches)
  const [wanted, setWanted] = useState(autoMotion)
  const [active, setActive] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const source = tall ? tallFilm : wideFilm

  useEffect(() => {
    const size = matchMedia(portrait)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const resize = () => setTall(size.matches)
    const change = () => setWanted(autoMotion())
    size.addEventListener('change', resize)
    motion.addEventListener('change', change)
    return () => {
      size.removeEventListener('change', resize)
      motion.removeEventListener('change', change)
    }
  }, [])

  useEffect(() => {
    const film = video.current!
    setUnavailable(false)
    if (progress.current) progress.current.style.strokeDashoffset = '100'
    setActive(false)
    let visible = false
    const update = () => setActive(visible && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(film)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [source])

  useEffect(() => {
    const film = video.current!
    if (!active || !wanted) {
      film.pause()
      return
    }
    let valid = true
    if (!film.getAttribute('src')) film.src = source
    film.muted = true
    film.play().catch(() => {
      if (valid) setWanted(false)
    })
    return () => {
      valid = false
    }
  }, [source, active, wanted])

  return (
    <>
      <video
        ref={video}
        key={source}
        className="film"
        aria-hidden="true"
        playsInline
        muted
        loop
        disablePictureInPicture
        preload="none"
        onTimeUpdate={({ currentTarget: film }) => {
          if (progress.current && film.duration) {
            progress.current.style.strokeDashoffset = String(100 - (film.currentTime / film.duration) * 100)
          }
        }}
        poster={tall ? tallPoster : widePoster}
        onError={() => setUnavailable(true)}
      />
      {!unavailable && (
        <button
          className="play glass"
          type="button"
          onClick={() => setWanted(!wanted)}
          aria-label={wanted ? 'Приостановить видео' : 'Воспроизвести видео'}
        >
          <svg className="progress" viewBox="0 0 52 52" aria-hidden="true">
            <circle
              ref={progress}
              cx="26"
              cy="26"
              r="25"
              fill="none"
              stroke="white"
              strokeWidth="1.6"
              pathLength="100"
              strokeDasharray="100"
              strokeDashoffset="100"
            />
          </svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {wanted ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M6 3.8 20 12 6 20.2Z" />}
          </svg>
        </button>
      )}
    </>
  )
}
