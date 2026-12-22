import { useState, useSyncExternalStore } from 'react'
import type { SimulationText } from '../data/preview'
import { scenarios, simulate, type Scenario } from '../lib/rehearsal'

// The server and the initial hydration pass both render the complete reading view.
// React switches to the browser snapshot after mounting. No subscription is needed.
const subscribe = () => () => undefined
const browserSnapshot = () => true
const serverSnapshot = () => false

export default function ReleaseCheck({
  heading,
  note,
  options,
  checks,
  feedback,
}: SimulationText & { note: string }) {
  const hydrated = useSyncExternalStore(subscribe, browserSnapshot, serverSnapshot)
  const [scenario, setScenario] = useState<Scenario>('missing')

  if (!hydrated) {
    return (
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {scenarios.map((key) => {
          const { responses, outcome } = simulate(key)
          return (
            <article
              key={key}
              aria-labelledby={`scenario-${key}`}
              className="rounded-2xl bg-surface p-5"
            >
              <h3 id={`scenario-${key}`} className="font-bold">
                {options[key]}
              </h3>
              <dl className="my-4">
                {checks.map((label, i) => (
                  <div key={label} className="flex flex-wrap justify-between gap-x-2">
                    <dt>{label}</dt>
                    <dd className="font-mono">{responses[i]}</dd>
                  </div>
                ))}
              </dl>
              <p>{feedback[outcome]}</p>
            </article>
          )
        })}
      </div>
    )
  }

  const { outcome, responses } = simulate(scenario)
  return (
    <div className="mt-3">
      <p className="text-sm text-muted">{note}</p>
      <div role="group" aria-label={heading} className="mt-6 flex flex-wrap gap-2">
        {scenarios.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={scenario === key}
            onClick={() => setScenario(key)}
            className="flex-1 cursor-pointer rounded-full border border-rule px-2 py-3 text-xs font-semibold hover:border-accent aria-pressed:border-action aria-pressed:bg-action aria-pressed:text-white sm:flex-none sm:px-5 sm:text-base"
          >
            {options[key]}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-5 rounded-3xl bg-surface p-5 sm:p-8">
        <dl className="grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-rule">
          {checks.map((label, index) => (
            <div
              key={label}
              className="flex items-center justify-between sm:block sm:px-6 sm:first:pl-0"
            >
              <dt className="text-sm font-medium text-muted">{label}</dt>
              <dd
                className={`font-mono sm:mt-1 sm:text-xl ${index === 2 && outcome !== 'complete' ? 'text-warning' : 'text-technical'}`}
              >
                {responses[index]}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 border-t border-rule pt-5 text-base leading-relaxed">
          {feedback[outcome]}
        </p>
      </div>
    </div>
  )
}
