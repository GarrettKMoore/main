import { useState } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import { useEffect } from 'react'

const initialLoad = 52
const halfLife = 8

function viralLoad(days: number) {
  return initialLoad * Math.pow(0.5, days / halfLife)
}

function daysToLoad(load: number) {
  return halfLife * (Math.log(initialLoad / load) / Math.log(2))
}

function MathExpression({
  tex,
  block = false,
}: {
  tex: string
  block?: boolean
}) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: block,
  })

  return (
    <span
      className={block ? 'fm-math fm-math-block' : 'fm-math'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

function FunctionsAndModels() {
  const [days, setDays] = useState(24)
  const load = viralLoad(days)
  const answerForTwo = daysToLoad(2)

  const plotWidth = 640
  const plotHeight = 390
  const left = 58
  const right = 18
  const top = 28
  const bottom = 48
  const graphWidth = plotWidth - left - right
  const graphHeight = plotHeight - top - bottom
  const maxDays = 48
  const maxLoad = 52

  const xForDay = (day: number) =>
    left + (day / maxDays) * graphWidth
  const yForLoad = (value: number) =>
    top + graphHeight - (value / maxLoad) * graphHeight

  const curve = Array.from({ length: 97 }, (_, index) => {
    const day = index / 2
    return `${xForDay(day)},${yForLoad(viralLoad(day))}`
  }).join(' ')

  const selectedX = xForDay(days)
  const selectedY = yForLoad(load)

  useEffect(() => {
  // Change browser tab title
  document.title = 'Functions and Models | GM'

  // Change browser tab icon
  const favicon = document.querySelector<HTMLLinkElement>(
    'link[rel="icon"]'
  )

  if (favicon) {
    favicon.href = `${import.meta.env.BASE_URL}gm.svg`
    favicon.type = 'image/svg+xml'
  }
  }, [])

  return (
    <div className="site-shell fm-page">
      <header className="navbar">
        <nav>
          <a href={import.meta.env.BASE_URL}>Home</a>
          <a href={`${import.meta.env.BASE_URL}#about`}>About</a>
          <a href={`${import.meta.env.BASE_URL}#projects`}>Work</a>
          <a href={`${import.meta.env.BASE_URL}main2.pdf`} target="_blank" rel="noopener noreferrer">
            CV
          </a>
        </nav>
      </header>

      <main>
        <header className="fm-hero">
          <div className="fm-hero-copy">
            <p className="eyebrow">DIFFERENTIAL AND INTEGRAL CALCULUS · PROJECT 01</p>
            <h1>Functions and Models</h1>
            <p className="fm-deck">
              What does it mean to model change?
              Follow one patient's viral load through the language of exponential functions.
            </p>

            <a className="fm-start-link" href="#question">
              Start the exploration ↓
            </a>
          </div>

          <div className="fm-hero-visual" aria-hidden="true">
            <svg viewBox="0 0 520 420">
              <g className="fm-orbit-lines">
                <ellipse cx="260" cy="210" rx="195" ry="112" />
                <ellipse cx="260" cy="210" rx="112" ry="195" transform="rotate(36 260 210)" />
                <ellipse cx="260" cy="210" rx="112" ry="195" transform="rotate(-36 260 210)" />
              </g>
              <circle className="fm-orbit-core" cx="260" cy="210" r="46" />
              <circle className="fm-orbit-dot dot-one" cx="431" cy="171" r="9" />
              <circle className="fm-orbit-dot dot-two" cx="130" cy="308" r="7" />
              <circle className="fm-orbit-dot dot-three" cx="326" cy="41" r="6" />
            </svg>
          </div>
        </header>

        <nav className="fm-progress" aria-label="Lesson sections">
          <a href="#question"><span>01</span> The question</a>
          <a href="#model"><span>02</span> The model</a>
          <a href="#inverse"><span>03</span> Going backward</a>
          <a href="#answer"><span>04</span> The answer</a>
        </nav>

        <section id="question" className="fm-chapter">
          <div className="fm-chapter-heading">
            <p className="fm-chapter-number">01 · THE QUESTION</p>
            <h2>A changing quantity</h2>
          </div>

          <div className="fm-chapter-grid">
            <div className="fm-prose">
              <p>
                The viral load for an HIV patient is <strong>52.0 RNA copies/mL </strong>
                before treatment begins. Eight days later, the viral load is half
                of the initial amount.
              </p>
              <p>
                Because the amount is measured at regular intervals, we can describe
                the viral load as a function of time:
              </p>
              <div className="fm-function-line">
                <MathExpression tex="V(t) = \text{viral load after } t \text{ days}" block />
              </div>
            </div>

            <aside className="fm-data-card">
              <p className="fm-card-label">Two known observations</p>
              <div className="fm-data-row">
                <span>Day 0</span>
                <strong>52.0</strong>
                <small>copies/mL</small>
              </div>
              <div className="fm-data-row">
                <span>Day 8</span>
                <strong>26.0</strong>
                <small>copies/mL</small>
              </div>
            </aside>
          </div>
        </section>

        <section id="model" className="fm-chapter">
          <div className="fm-chapter-heading">
            <p className="fm-chapter-number">02 · BUILD THE MODEL</p>
            <h2>Repeated halving</h2>
          </div>

          <div className="fm-chapter-grid fm-model-grid">
            <div className="fm-prose">
              <p>
                The load is multiplied by <MathExpression tex="\frac{1}{2}" /> every eight days.
                Every additional eight-day interval repeats that same factor.
              </p>

              <div className="fm-equation-stage">
                <div className="fm-equation">
                  <MathExpression tex="V(t) = 52.0\left(\frac{1}{2}\right)^{t/8}" block />
                </div>
                <p>Initial amount × fraction remaining per half-life</p>
              </div>

              <p>
                This is exponential decay: equal changes in time produce equal
                percentage changes in viral load.
              </p>
            </div>

            <div className="fm-graph-card">
              <div className="fm-graph-header">
                <div>
                  <p>Viral load</p>
                  <strong>{load.toFixed(1)} <small>copies/mL</small></strong>
                </div>
                <span>DAY {days}</span>
              </div>

              <svg
                className="fm-graph"
                viewBox={`0 0 ${plotWidth} ${plotHeight}`}
                aria-label={`Viral load after ${days} days is ${load.toFixed(1)} RNA copies per milliliter`}
                role="img"
              >
                {[0, 13, 26, 39, 52].map((tick) => (
                  <g key={tick}>
                    <line
                      className="fm-grid-line"
                      x1={left}
                      x2={plotWidth - right}
                      y1={yForLoad(tick)}
                      y2={yForLoad(tick)}
                    />
                    <text className="fm-axis-label" x={left - 12} y={yForLoad(tick) + 4} textAnchor="end">
                      {tick}
                    </text>
                  </g>
                ))}

                {[0, 8, 16, 24, 32, 40, 48].map((tick) => (
                  <g key={tick}>
                    <line
                      className="fm-grid-line"
                      x1={xForDay(tick)}
                      x2={xForDay(tick)}
                      y1={top}
                      y2={plotHeight - bottom}
                    />
                    <text className="fm-axis-label" x={xForDay(tick)} y={plotHeight - 20} textAnchor="middle">
                      {tick}
                    </text>
                  </g>
                ))}

                <line className="fm-axis" x1={left} x2={plotWidth - right} y1={plotHeight - bottom} y2={plotHeight - bottom} />
                <line className="fm-axis" x1={left} x2={left} y1={top} y2={plotHeight - bottom} />
                <polyline className="fm-decay-line" points={curve} />
                <line className="fm-selected-guide" x1={selectedX} x2={selectedX} y1={selectedY} y2={plotHeight - bottom} />
                <circle className="fm-selected-ring" cx={selectedX} cy={selectedY} r="9" />
                <circle className="fm-selected-dot" cx={selectedX} cy={selectedY} r="4" />
                <text className="fm-axis-title" x={plotWidth - right} y={plotHeight - 2} textAnchor="end">DAYS</text>
                <text className="fm-axis-title" x={left} y={14}>RNA COPIES/mL</text>
              </svg>

              <label className="fm-slider">
                <span>Day 0</span>
                <input
                  type="range"
                  min="0"
                  max="48"
                  value={days}
                  onChange={(event) => setDays(Number(event.target.value))}
                  aria-label="Days after treatment"
                />
                <span>Day 48</span>
              </label>
            </div>
          </div>

          <div className="fm-answer-strip">
            <p className="fm-strip-label">After 24 days</p>
            <div className="fm-strip-math">
              <MathExpression tex="V(24) = 52.0\left(\frac{1}{2}\right)^{24/8}" block />
              <span>=</span>
              <MathExpression tex="6.5\ \mathrm{RNA\ copies/mL}" block/>
            </div>
          </div>
        </section>

        <section id="inverse" className="fm-chapter">
          <div className="fm-chapter-heading">
            <p className="fm-chapter-number">03 · GOING BACKWARD</p>
            <h2>From load to time</h2>
          </div>

          <div className="fm-chapter-grid">
            <div className="fm-prose">
              <p>
                The forward function takes a number of days and returns a viral load.
                Its inverse reverses the question: given a viral load, how many days
                have passed?
              </p>
              <p>
                Starting with <MathExpression tex="V = 52\left(\frac{1}{2}\right)^{t/8}" />,
                isolate the exponential, take the natural logarithm, and solve for <MathExpression tex="t" />.
              </p>

              <div className="fm-inverse-equation">
                <MathExpression tex="t(V) = \frac{8\ln(52/V)}{\ln 2}" block />
              </div>

              <p>
                The meaning is direct: <MathExpression tex="t(V)" /> is the number of days
                required for the viral load to fall to <MathExpression tex="V" /> RNA copies/mL.
                Its domain is <MathExpression tex="0 < V \leq 52" />.
              </p>
            </div>

            <aside className="fm-inverse-note">
              <p className="fm-card-label">READING THE INVERSE</p>
              <div className="fm-reverse-visual">
                <div>
                  <span>Time</span>
                  <strong><MathExpression tex="t" /></strong>
                </div>
                <b>⇄</b>
                <div>
                  <span>Viral load</span>
                  <strong><MathExpression tex="V" /></strong>
                </div>
              </div>
              <p>
                <MathExpression tex="V" /> converts days to copies/mL.{' '}
                <MathExpression tex="t = V^{-1}" /> converts copies/mL back to days.
              </p>
            </aside>
          </div>
        </section>

        <section id="answer" className="fm-chapter fm-final">
          <div className="fm-chapter-heading">
            <p className="fm-chapter-number">04 · THE ANSWER</p>
            <h2>When does the load reach 2.0?</h2>
          </div>

          <div className="fm-solution">
            <div className="fm-solution-step">
              <span>1</span>
              <p>Substitute <MathExpression tex="V = 2" /> into the inverse.</p>
            </div>
            <div className="fm-solution-equation">
              <MathExpression tex="t(2) = \frac{8\ln(52/2)}{\ln 2}" block />
            </div>
            <div className="fm-solution-step">
              <span>2</span>
              <p>Evaluate the logarithms.</p>
            </div>
            <div className="fm-solution-result">
              <strong>{answerForTwo.toFixed(1)}</strong>
              <div>
                <span>days</span>
                <p>after treatment begins</p>
              </div>
            </div>
          </div>

          <p className="fm-final-note">
            Therefore, the viral load reaches approximately 2.0 RNA copies/mL
            after <strong>{answerForTwo.toFixed(1)} days</strong>.
          </p>
        </section>
      </main>

      <footer>
        <p>GARRETT MOORE</p>
        <p>garrettkmoore@gmail.com</p>
      </footer>
    </div>
  )
}

export default FunctionsAndModels