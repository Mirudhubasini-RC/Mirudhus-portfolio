import { lazy, Suspense, useCallback, useMemo, useState } from 'react'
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

function App() {
  const [activeId, setActiveId] = useState<WorldId | null>(null)
  const activeWorld = useMemo(
    () => worlds.find((w) => w.id === activeId) ?? null,
    [activeId],
  )

  const selectWorld = useCallback((id: WorldId) => {
    setActiveId(id)
    requestAnimationFrame(() => {
      document.getElementById('story')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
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
      <Experience />
      <About />
      <Contact />
      <NavDock />
    </div>
  )
}

export default App
