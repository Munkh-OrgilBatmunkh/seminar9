import { useEffect, useRef, useState } from 'react'
import { profile, chapters, bug, next, coffee } from './content'
import './index.css'

const fmt = (n) => n.toLocaleString('en-US') + '₮'
const KEY = 'supporters'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [supporters, setSupporters] = useState(load)
  const [cups, setCups] = useState(1)
  const [name, setName] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [invoice, setInvoice] = useState(null) // QPay нэхэмжлэл
  const [thanks, setThanks] = useState('')
  const timer = useRef(null)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(supporters))
  }, [supporters])
  useEffect(() => () => clearInterval(timer.current), [])

  const totalCups = supporters.reduce((s, x) => s + x.cups, 0)
  const amount = cups * coffee.price

  async function donate(e) {
    e.preventDefault()
    setError('')
    setThanks('')
    if (!name.trim()) return setError('Нэрээ бичнэ үү.')
    setBusy(true)
    try {
      const res = await fetch('/api/create-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, name: name.trim() }),
      })
      if (!res.ok) throw new Error()
      const inv = await res.json()
      setInvoice({ ...inv, cups, name: name.trim(), note: note.trim() })
      poll(inv.id, amount, cups, name.trim(), note.trim())
    } catch {
      setError('Нэхэмжлэл үүсгэж чадсангүй. Дахин оролдоно уу.')
    } finally {
      setBusy(false)
    }
  }

  // Төлбөр төлөгдсөнийг 3 секунд тутам шалгана (polling)
  function poll(id, amt, c, n, m) {
    clearInterval(timer.current)
    let tries = 0
    timer.current = setInterval(async () => {
      tries++
      try {
        const r = await fetch('/api/check-invoice?id=' + id)
        const d = await r.json()
        if (d.status === 'paid' && Number(d.amount) === amt) {
          clearInterval(timer.current)
          setSupporters((s) => [{ id, name: n, note: m, cups: c }, ...s])
          setThanks(`Баярлалаа, ${n}! Таны ${c} кофе амжилттай хүрлээ ☕`)
          setInvoice(null)
          setName('')
          setNote('')
          setCups(1)
        }
      } catch {
        /* дараагийн оролдлогоор үргэлжилнэ */
      }
      if (tries > 100) {
        clearInterval(timer.current)
        setInvoice(null)
        setError('Хугацаа дууслаа. Дахин оролдоно уу.')
      }
    }, 3000)
  }

  function cancel() {
    clearInterval(timer.current)
    setInvoice(null)
  }

  return (
    <>
      <header className="top wrap">
        <a className="logo" href="#top">
          ☕ coffee <span>&</span> code.
        </a>
        <nav>
          <a href="#journey">Миний аялал</a>
          <a href="#bug">Алдаа</a>
          <a href="#next">Дараа нь</a>
          <a className="btn-line" href="#coffee">
            Кофе авч өгөх
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div>
            <p className="eyebrow">● {profile.eyebrow}</p>
            <h1>
              {profile.title1}
              <br />
              {profile.title2}
            </h1>
            <p className="lead">
              Сайн уу, би {profile.name} 👋
              <br />
              {profile.intro}
            </p>
            <a className="btn" href="#journey">
              Аяллыг үзэх ↓
            </a>
            <p className="meta">
              {'</>'} {profile.course}
            </p>
          </div>
          <figure
            className="art"
            role="img"
            aria-label="Зурагны оронд: кофе, зөөврийн компьютер"
          >
            <div className="emoji" aria-hidden="true">
              💻☕
            </div>
            <figcaption>{profile.quote}</figcaption>
          </figure>
        </section>

        <ul className="strip wrap">
          {profile.strip.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <section id="journey" className="wrap block">
          <h2>Жижиг алхам. Жинхэнэ ахиц.</h2>
          <p className="sub">
            Хоосон файлаас интернетийн жижиг буланд хүртэл. Надад үлдсэн зүйлс
            энд байна.
          </p>
          <div className="grid">
            {chapters.map((c) => (
              <article className="card" key={c.no}>
                <div className="card-top">
                  <span className="ico">{c.icon}</span>
                  <small>БҮЛЭГ {c.no}</small>
                </div>
                <small className="topic">{c.topic}</small>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <p className="tip">↳ {c.tip}</p>
                <details>
                  <summary>Жижиг кодын жишээ</summary>
                  <pre>
                    <code>{c.code}</code>
                  </pre>
                </details>
              </article>
            ))}
          </div>
        </section>

        <section id="bug" className="wrap block two">
          <div>
            <small className="eyebrow">{bug.eyebrow}</small>
            <h2>
              {bug.title1}
              <br />
              <em>{bug.title2}</em>
            </h2>
            <p className="sub">{bug.story}</p>
            <p className="take">🌿 {bug.takeaway}</p>
          </div>
          <div className="panel">
            <small>🐞 ЖИЖИГ АЛДААНЫ ДҮГНЭЛТ</small>
            <ol className="steps">
              {bug.steps.map((s, i) => (
                <li key={i}>
                  <b>{s.t}</b>
                  <span>{s.d}</span>
                </li>
              ))}
            </ol>
            <pre className="diff">
              {bug.diff.map((l, i) => (
                <div key={i}>
                  {l.sign} {l.code}
                </div>
              ))}
            </pre>
          </div>
        </section>

        <section id="next" className="wrap block">
          <h2>
            {next.title1} <em>{next.title2}</em>
          </h2>
          <p className="sub">{next.sub}</p>
          <div className="next">
            {next.items.map((n) => (
              <div key={n.t}>
                <b>
                  {n.icon} {n.t}
                </b>
                <p>{n.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="coffee" className="coffee">
          <div className="wrap two">
            <div>
              <h2>
                Сайн код сайн кофегоос <em>эхэлдэг.</em>
              </h2>
              <p className="sub">
                Миний аялал таныг инээмсэглүүлсэн бол дараагийн бүлгийг хамтдаа
                тэжээгээрэй.
              </p>

              <form onSubmit={donate} noValidate>
                <fieldset>
                  <legend>Хэдэн кофе?</legend>
                  <div className="opts">
                    {coffee.options.map((o) => (
                      <button
                        type="button"
                        key={o}
                        aria-pressed={cups === o}
                        className={cups === o ? 'opt on' : 'opt'}
                        onClick={() => setCups(o)}
                      >
                        ☕ × {o}
                        <small>{fmt(o * coffee.price)}</small>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <label htmlFor="name">Таны нэр (заавал)</label>
                <input
                  id="name"
                  value={name}
                  maxLength={40}
                  placeholder="Таныг юу гэж дуудах вэ?"
                  onChange={(e) => setName(e.target.value)}
                />

                <label htmlFor="note">Жижиг мессеж (заавал биш)</label>
                <textarea
                  id="note"
                  rows="3"
                  maxLength={200}
                  value={note}
                  placeholder="Сайхан үг, зөвлөгөө эсвэл зүгээр л мэндчилгээ…"
                  onChange={(e) => setNote(e.target.value)}
                />

                {error && (
                  <p className="err" role="alert">
                    {error}
                  </p>
                )}
                <button className="btn big" disabled={busy || !!invoice}>
                  ☕ {busy ? 'Үүсгэж байна…' : 'Кофе авч өгөх'}{' '}
                  <span>{fmt(amount)}</span>
                </button>
              </form>

              {invoice && (
                <div className="pay" role="status">
                  <h3>QPay-ээр төлнө үү · {fmt(invoice.amount)}</h3>
                  {invoice.qrImage && (
                    <img src={invoice.qrImage} alt="QPay төлбөрийн QR код" />
                  )}
                  <div className="banks">
                    {(invoice.urls || []).slice(0, 8).map((u) => (
                      <a key={u.name} href={u.link}>
                        {u.name}
                      </a>
                    ))}
                  </div>
                  <p className="meta">Төлбөр төлөгдөхийг хүлээж байна…</p>
                  <button className="btn-line" onClick={cancel}>
                    Цуцлах
                  </button>
                </div>
              )}
              {thanks && (
                <p className="thanks" role="status">
                  {thanks}
                </p>
              )}
            </div>

            <aside className="panel wall">
              <h3>Сайхан сэтгэлийн жижиг хана</h3>
              <p className="sub">Намайг дэмжиж буй хүмүүс.</p>
              <p className="total">
                ☕ {totalCups} кофе · {fmt(totalCups * coffee.price)}
              </p>
              {supporters.length === 0 && (
                <p className="sub">Анхны дэмжигч болоорой 🌱</p>
              )}
              <ul>
                {supporters.map((s) => (
                  <li key={s.id}>
                    <span className="av">{s.name[0]?.toUpperCase()}</span>
                    <div>
                      <b>{s.name}</b>
                      <p>{s.note}</p>
                    </div>
                    <small>☕ × {s.cups}</small>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <span className="logo">
          ☕ coffee <span>&</span> code.
        </span>
        <span>Интернетийн жижиг булан · {profile.name}</span>
        <a href="#top">Дээш буцах ↑</a>
      </footer>
    </>
  )
}
