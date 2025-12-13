import useSimulationStore from '../../store/simulationStore'
import { useState } from 'react'

function NodeCard({ node }) {
  const [open, setOpen] = useState(false)

  const capacity = node.cache_size || node.resources || 0
  const used = node.cache_entries ? node.cache_entries.length : 0
  const pct = capacity ? Math.round((used / capacity) * 100) : 0

  return (
    <div className="border rounded p-3 bg-white">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-500">{node.type.toUpperCase()}</div>
          <div className="font-medium">{node.id}</div>
          <div className="text-xs text-slate-500">{node.location}</div>
        </div>
        <div className="text-right">
          {node.type === 'edge' && (
            <div className="text-xs">{used}/{capacity} ({pct}%)</div>
          )}
          {node.type === 'origin' && <div className="text-xs">resources: {capacity}</div>}
        </div>
      </div>

      {node.type === 'edge' && (
        <div className="mt-3">
          <div className="w-full bg-slate-100 h-2 rounded overflow-hidden">
            <div style={{ width: `${Math.min(pct,100)}%` }} className={`h-2 bg-indigo-500`} />
          </div>
          <div className="mt-2 flex gap-2 text-xs">
            <div className="text-slate-600">Hits: {node.hits}</div>
            <div className="text-slate-600">Misses: {node.misses}</div>
          </div>
        </div>
      )}

      <div className="mt-3">
        <button onClick={() => setOpen(!open)} className="text-xs text-indigo-600">{open ? 'Hide' : 'Show'} details</button>
      </div>

      {open && (
        <div className="mt-3 text-xs text-slate-700">
          <div className="font-medium">Cache entries</div>
          {node.cache_entries && node.cache_entries.length > 0 ? (
            <ul className="mt-2 space-y-1 max-h-32 overflow-auto">
              {node.cache_entries.map((c, i) => (
                <li key={i} className="flex justify-between">
                  <span className="truncate">{c.key}</span>
                  <span className="text-slate-500">{Math.round(c.size || 0)}B</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-slate-400">No cached entries</div>
          )}
        </div>
      )}
    </div>
  )
}

export default function CacheState() {
  const nodes = useSimulationStore((s) => s.nodes)

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Nodes</h2>
      <div className="grid grid-cols-3 gap-4">
        {nodes.map((n) => (
          <NodeCard key={n.id} node={n} />
        ))}
      </div>
    </div>
  )
}
