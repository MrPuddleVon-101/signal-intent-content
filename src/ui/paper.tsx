import { useState, type ReactNode } from 'react'
import { Sup } from './lib'

/** A chapter: its title and plain summary stay pinned on the left while short beats scroll on the right. */
export function Chapter({ id, n, kicker, title, plain, children }: { id: string; n: string; kicker: string; title: string; plain: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="paper" aria-labelledby={`${id}-h`}>
      <div className="pp">
        <header className="pp-side">
          <p className="ch-n"><span>{n}</span>{kicker}</p>
          <h2 id={`${id}-h`}>{title}</h2>
          <div className="plain"><b>In plain words</b><p>{plain}</p></div>
        </header>
        <div className="pp-main">{children}</div>
      </div>
    </section>
  )
}
/** One idea: a short headline, a few facts, one figure. */
export function Beat({ n, t, children }: { n: string; t: string; children: ReactNode }) {
  return <article className="beat"><p className="bt-n">{n}</p><h3>{t}</h3>{children}</article>
}
/** Short facts, each led by its number. */
export function Facts({ items }: { items: [ReactNode, ReactNode, number?][] }) {
  return <ul className="facts">{items.map(([b, t, s], i) => <li key={i}><b>{b}</b><span>{t}{s ? <Sup n={s} /> : null}</span></li>)}</ul>
}
export function P({ children }: { children: ReactNode }) { return <p className="bt-p">{children}</p> }
/** A numbered figure. The title says what to look at; the note says where the data comes from. */
export function Fig({ n, t, children, note }: { n: number; t: string; children: ReactNode; note?: ReactNode }) {
  return (
    <figure className="fig">
      <figcaption><b>Fig. {n}</b>{t}</figcaption>
      <div className="fig-in">{children}</div>
      {note && <p className="fig-note">{note}</p>}
    </figure>
  )
}
/** A photograph with labels pinned to the parts that matter. */
export function Photo({ src, alt, pins = [], credit }: { src: string; alt: string; pins?: ([number, number, string] | [number, number, string, 'l' | 'r'])[]; credit?: ReactNode }) {
  return (
    <div className="photo">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {pins.map(([x, y, t, side = 'r']) => <span key={t} className={`pin ${side}`} style={{ left: `${x}%`, top: `${y}%` }}><i /><em>{t}</em></span>)}
      {credit && <span className="credit">{credit}</span>}
    </div>
  )
}
/** A word that might be new, with its meaning one tap away. */
export function Term({ w, children }: { w: string; children: ReactNode }) {
  const [o, setO] = useState(false)
  return <span className="term"><button type="button" aria-expanded={o} onClick={() => setO(!o)}>{w}</button>{o && <span className="def" role="note">{children}</span>}</span>
}
export function Stat({ v, u, l, s }: { v: string; u?: string; l: string; s?: number }) {
  return <div className="stat"><b>{v}{u && <small>{u}</small>}</b><span>{l}{s ? <Sup n={s} /> : null}</span></div>
}
export function Stats({ children }: { children: ReactNode }) { return <div className="stats">{children}</div> }
export function Note({ children }: { children: ReactNode }) { return <p className="note">{children}</p> }
/** Horizontal bars with the value at the end. */
export function Bars({ rows, max, unit = '', label, accent }: { rows: [string, number, string?][]; max: number; unit?: string; label: string; accent?: number[] }) {
  return (
    <div className="hbars" role="img" aria-label={label}>
      {rows.map(([k, v, sub], i) => (
        <div key={k} className={`hbar ${accent?.includes(i) ? 'hot' : ''}`}><span className="hk">{k}{sub && <em>{sub}</em>}</span><span className="ht"><i style={{ width: `${Math.max(0.6, (v / max) * 100)}%` }} /></span><b>{v.toLocaleString('en-US')}{unit}</b></div>
      ))}
    </div>
  )
}
/** A plain table: the most honest figure there is. */
export function Table({ head, rows, hot }: { head: string[]; rows: ReactNode[][]; hot?: number }) {
  return (
    <table className="tbl"><thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i} className={hot === i ? 'hot' : ''}>{r.map((c, j) => j ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>)}</tr>)}</tbody></table>
  )
}
