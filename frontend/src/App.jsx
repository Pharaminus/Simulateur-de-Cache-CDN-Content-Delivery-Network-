import { useState, useEffect, useRef } from 'react'
import useSimulationStore from './store/simulationStore'
import { startSimulation, getStatus } from './services/api'
import useWebSocket from './hooks/useWebSocket'
import CacheConfig from './components/Configuration/CacheConfig'
import TrafficConfig from './components/Configuration/TrafficConfig'
import ScenarioSelector from './components/Configuration/ScenarioSelector'
import MetricsPanel from './components/Dashboard/MetricsPanel'
import EventLog from './components/Dashboard/EventLog'
import PerformanceCharts from './components/Visualization/PerformanceCharts'
import GeographicHeatmap from './components/Visualization/GeographicHeatmap'
import NetworkFlow from './components/Visualization/NetworkFlow'
import CacheState from './components/Visualization/CacheState'
import './App.css'

const views = ['Simulation', 'Dashboard', 'Visualization', 'Configuration']

function App() {
  const [view, setView] = useState('Simulation')
  const status = useSimulationStore((s) => s.status)
  const setStatus = useSimulationStore((s) => s.setStatus)
  const pushEvent = useSimulationStore((s) => s.pushEvent)
  const metrics = useSimulationStore((s) => s.metrics)

  const { send, connected } = useWebSocket({
    url: 'ws://localhost:8000/api/ws',
    onMessage: (msg) => {
      pushEvent(msg)
    },
  })

  // simulator control
  const [simRunning, setSimRunning] = useState(false)
  const simStopRef = useRef(null)

  useEffect(() => {
    return () => {
      if (simStopRef.current) simStopRef.current()
    }
  }, [])

  async function toggleSimulator() {
    if (!simRunning) {
      const { startFrontendSimulator } = await import('./services/simulator')
      simStopRef.current = startFrontendSimulator(1000)
      setSimRunning(true)
      pushEvent('Frontend simulator started')
    } else {
      if (simStopRef.current) simStopRef.current()
      simStopRef.current = null
      setSimRunning(false)
      pushEvent('Frontend simulator stopped')
    }
  }

  useEffect(() => {
    async function refresh() {
      try {
        const res = await getStatus()
        setStatus(res.status)
      } catch (e) {
        setStatus('offline')
      }
    }
    refresh()
  }, [setStatus])

  async function handleStart() {
    const config = useSimulationStore.getState().config
    try {
      const res = await startSimulation(config)
      setStatus(res.status || 'started')
      pushEvent('Simulation started')
      // notify backend via websocket if available
      if (connected) send(JSON.stringify({ type: 'start', config }))
    } catch (e) {
      pushEvent('Failed to start simulation')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-white shadow px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold">CDN Cache Simulator</h1>
          <span className="text-sm text-slate-500">Interface interactive</span>
        </div>
          <div className="flex items-center gap-4">
          <div className="text-sm">Status: <strong>{status}</strong></div>
          <button onClick={handleStart} className="px-3 py-1 bg-indigo-600 text-white rounded">Run</button>
          <button onClick={toggleSimulator} className={`px-3 py-1 rounded ${simRunning ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-700'}`}>
            {simRunning ? 'Stop demo' : 'Start demo'}
          </button>
        </div>
      </header>

      <div className="flex">
        <nav className="w-56 bg-white border-r min-h-[calc(100vh-64px)] p-4">
          <ul className="space-y-2">
            {views.map((v) => (
              <li key={v}>
                <button
                  className={`w-full text-left px-3 py-2 rounded ${v === view ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-50'}`}
                  onClick={() => setView(v)}
                >
                  {v}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <h3 className="text-xs text-slate-500 uppercase">Quick Config</h3>
            <div className="mt-2">
              <ScenarioSelector />
            </div>
          </div>
        </nav>

        <main className="flex-1 p-6">
          {view === 'Simulation' && (
            <section className="grid grid-cols-3 gap-6">
              <div className="col-span-1 bg-white p-4 rounded shadow">
                <h2 className="font-medium">Configuration</h2>
                <CacheConfig />
                <TrafficConfig />
              </div>
              <div className="col-span-2 bg-white p-4 rounded shadow">
                <h2 className="font-medium">Event log</h2>
                <EventLog />
              </div>
            </section>
          )}

          {view === 'Dashboard' && (
            <section className="grid grid-cols-3 gap-6">
              <div className="col-span-2 bg-white p-4 rounded shadow">
                <h2 className="font-medium">Performance Charts</h2>
                <PerformanceCharts data={metrics} />
              </div>
              <div className="col-span-1 bg-white p-4 rounded shadow">
                <h2 className="font-medium">Metrics</h2>
                <MetricsPanel />
              </div>
            </section>
          )}

          {view === 'Visualization' && (
            <section className="grid grid-cols-3 gap-6">
              <div className="col-span-1 bg-white p-4 rounded shadow">
                <GeographicHeatmap />
              </div>
              <div className="col-span-1 bg-white p-4 rounded shadow">
                <CacheState />
              </div>
              <div className="col-span-1 bg-white p-4 rounded shadow">
                <NetworkFlow />
              </div>
            </section>
          )}

          {view === 'Configuration' && (
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-medium">Full Configuration</h2>
              <CacheConfig />
              <TrafficConfig />
              <ScenarioSelector />
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
