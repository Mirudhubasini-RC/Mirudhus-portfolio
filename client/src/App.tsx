import { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { NavDock } from './components/NavDock'
import { WorldDetail } from './components/WorldDetail'
import { worlds, type WorldId } from './data/content'
import './App.css'

const WorldPicker = lazy(() =>
  import('./components/WorldPicker').then((m) => ({ default: m.WorldPicker })),
)

function scrollToStory() {
  const el = document.getElementById('story')
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function App() {
  const [activeId, setActiveId] = useState<WorldId | null>('support')
  const scrollTimers = useRef<number[]>([])
  const activeWorld = useMemo(
    () => worlds.find((w) => w.id === activeId) ?? null,
    [activeId],
  )

  const selectWorld = useCallback((id: WorldId) => {
    setActiveId(id)
    scrollTimers.current.forEach((t) => window.clearTimeout(t))
    scrollTimers.current = [
      window.setTimeout(scrollToStory, 0),
      window.setTimeout(scrollToStory, 120),
      window.setTimeout(scrollToStory, 280),
    ]
  }, [])

  const enterLab = useCallback(() => {
    document.getElementById('worlds')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="app">
      <Hero onEnter={enterLab} />
      <Suspense
        fallback={
          <section className="world-picker-fallback" id="worlds">
            <p>Loading the lab…</p>
          </section>
        }
      >
        <WorldPicker worlds={worlds} activeId={activeId} onSelect={selectWorld} />
      </Suspense>
      <WorldDetail world={activeWorld} onClose={() => setActiveId(null)} />
      <Experience onOpenWorld={selectWorld} />
      <About />
      <Contact />
      <NavDock />
    </div>
  )
}

export default App
