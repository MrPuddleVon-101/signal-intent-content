import { useState, type ReactNode } from 'react'
import { Sup } from './lib'

/** A chapter of the paper: a number, one plain sentence, then the depth. */
export function Chapter({ id, n, kicker, title, plain, children }: { id: string; n: string; kicker: string; title: string; plain: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="paper" aria-labelledby={`${id}-h`}>
      <header className="ch-head">
        <p className="ch-n"><span>{n}</span>{kicker}</p>
        <h2 id={`${id}-h`}>{title}</h2>
        <div className="plain"><b>In plain words</b><p>{plain}</p></div>
      </header>
      <div className="ch-body">{children}</div>
    </section>
  )
}
/** A sub-section: a short claim as the heading, then the explanation. */
export function Part({ t, children, wide = false }: { t: string; children: ReactNode; wide?: boolean }) {
  return <div className={`part-b ${wide ? 'wide' : ''}`}><h3>{t}</h3>{children}</div>
}
/** A numbered figure with a caption that says what to look at. */
export function Fig({ n, t, children, note, wide = false }: { n: number; t: string; children: ReactNode; note?: ReactNode; wide?: boolean }) {
  return (
    <figure className={`fig ${wide ? 'wide' : ''}`}>
      <div className="fig-in">{children}</div>
      <figcaption><b>Fig. {n}</b> {t}{note && <span className="fig-note">{note}</span>}</figcaption>
    </figure>
  )
}
/** A word that might be new, with its meaning one tap away. */
export function Term({ w, children }: { w: string; children: ReactNode }) {
  const [o, setO] = useState(false)
  return <span className="term"><button type="button" aria-expanded={o} onClick={() => setO(!o)}>{w}</button>{o && <span className="def" role="note">{children}</span>}</span>
}
/** A big number with what it means. */
export function Stat({ v, u, l, s }: { v: string; u?: string; l: string; s?: number }) {
  return <div className="stat"><b>{v}{u && <small>{u}</small>}</b><span>{l}{s ? <Sup n={s} /> : null}</span></div>
}
export function Stats({ children }: { children: ReactNode }) { return <div className="stats">{children}</div> }
/** An aside that says what we are not claiming. */
export function Note({ children }: { children: ReactNode }) { return <p className="note">{children}</p> }
/** Horizontal bars, labelled at the end. */
export function Bars({ rows, max, unit = '', label, accent }: { rows: [string, number, string?][]; max: number; unit?: string; label: string; accent?: number[] }) {
  return (
    <div className="hbars" role="img" aria-label={label}>
      {rows.map(([k, v, sub], i) => (
        <div key={k} className={`hbar ${accent?.includes(i) ? 'hot' : ''}`}><span className="hk">{k}{sub && <em>{sub}</em>}</span><span className="ht"><i style={{ width: `${Math.max(0.6, (v / max) * 100)}%` }} /></span><b>{v.toLocaleString('en-US')}{unit}</b></div>
      ))}
    </div>
  )
}
