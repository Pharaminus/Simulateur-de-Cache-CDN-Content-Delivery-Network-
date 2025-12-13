import useSimulationStore from '../../store/simulationStore'

export default function ScenarioSelector() {
	const setConfig = useSimulationStore((s) => s.setConfig)

	function applyScenario(name) {
		if (name === 'default') setConfig({ cache_size: 100, algorithm: 'LRU', traffic_pattern: 'uniform' })
		if (name === 'high-load') setConfig({ cache_size: 50, algorithm: 'LFU', traffic_pattern: 'hotspot' })
		if (name === 'conservative') setConfig({ cache_size: 500, algorithm: 'LRU', traffic_pattern: 'uniform' })
	}

	return (
		<div className="flex gap-2">
			<button onClick={() => applyScenario('default')} className="px-2 py-1 bg-slate-100 rounded">Default</button>
			<button onClick={() => applyScenario('high-load')} className="px-2 py-1 bg-amber-100 rounded">High load</button>
			<button onClick={() => applyScenario('conservative')} className="px-2 py-1 bg-green-100 rounded">Conservative</button>
		</div>
	)
}
