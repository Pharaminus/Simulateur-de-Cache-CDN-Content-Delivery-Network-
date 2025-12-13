import useSimulationStore from '../store/simulationStore'

// Simple frontend simulator that mutates nodes periodically to simulate hits/misses and cache entries
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

export function startFrontendSimulator(intervalMs = 1000) {
	const interval = setInterval(() => {
		const store = useSimulationStore.getState()
		const nodes = store.nodes.slice()

		// pick a random edge node and simulate a request
		const edgeNodes = nodes.filter(n => n.type === 'edge')
		if (edgeNodes.length === 0) return
		const node = edgeNodes[randomInt(0, edgeNodes.length - 1)]

		// simulate hit or miss
		const isHit = Math.random() < 0.6 // 60% hit probability
		if (isHit) {
			node.hits = (node.hits || 0) + 1
		} else {
			node.misses = (node.misses || 0) + 1
			// on miss, add a cache entry (with small chance)
			if (!node.cache_entries) node.cache_entries = []
			if (Math.random() < 0.5) {
				const key = `res-${Date.now()}-${randomInt(1,1000)}`
				node.cache_entries.push({ key, size: randomInt(100, 5000) })
				// enforce capacity
				if (node.cache_entries.length > (node.cache_size || 100)) {
					node.cache_entries.splice(0, 1)
				}
			}
		}

		// push a metrics snapshot
		const metric = { timestamp: Date.now(), node: node.id, hits: node.hits || 0, misses: node.misses || 0, hit_ratio: (node.hits || 0) / Math.max(1, ((node.hits || 0) + (node.misses || 0))) }
		useSimulationStore.getState().pushMetric(metric)
		useSimulationStore.getState().updateNode(node.id, node)
		useSimulationStore.getState().pushEvent(`${node.id} ${isHit ? 'HIT' : 'MISS'} @ ${new Date().toLocaleTimeString()}`)
	}, intervalMs)

	return () => clearInterval(interval)
}

export default { startFrontendSimulator }
